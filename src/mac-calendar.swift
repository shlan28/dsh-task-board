import EventKit
import Foundation

struct EventInput: Decodable {
    let id: String
    let title: String
    let note: String
    let start: Double
    let end: Double
}

struct Request: Decodable {
    let action: String
    let ids: [String]?
    let start: Double?
    let end: Double?
    let existing: [String]?
    let entries: [EventInput]?
}

struct Operation {
    let directory: URL
    let output: FileHandle

    func respond(_ data: [String: Any]) throws {
        try output.write(contentsOf: JSONSerialization.data(withJSONObject: data))
    }

    func nextLine() throws {
        try output.write(contentsOf: Data([10]))
    }

    func run() async throws {
        let input = directory.appendingPathComponent("request.json")
        let attributes = try FileManager.default.attributesOfItem(atPath: input.path)
        guard let size = attributes[.size] as? Int, size <= 32_000_000 else {
            return try respond(["error": "Calendar transfer limit exceeded"])
        }
        let request = try JSONDecoder().decode(Request.self, from: Data(contentsOf: input))
        if request.action == "health" {
            return try respond(["ready": true, "applicationId": Bundle.main.bundleIdentifier ?? ""])
        }

        let status = EKEventStore.authorizationStatus(for: .event)
        let store = EKEventStore()
        if request.action == "authorize" {
            if let issue = authorizationIssue(status), issue != "Calendar permission needed", issue != "Calendar write-only access" {
                return try respond(["error": issue])
            }
            if authorizationIssue(status) == nil { return try respond(["authorized": true]) }
            do {
                let granted: Bool
                if #available(macOS 14.0, *) {
                    granted = try await store.requestFullAccessToEvents()
                } else {
                    granted = try await store.requestAccess(to: .event)
                }
                if granted { return try respond(["authorized": true]) }
                return try respond(["error": authorizationIssue(EKEventStore.authorizationStatus(for: .event)) ?? "Calendar access denied"])
            } catch {
                let updated = EKEventStore.authorizationStatus(for: .event)
                return try respond(["error": updated == .denied || updated == .restricted
                    ? authorizationIssue(updated) ?? "Calendar authorization request failed" : "Calendar authorization request failed"])
            }
        }
        if let issue = authorizationIssue(status) { return try respond(["error": issue]) }
        let calendars = store.calendars(for: .event)
        if request.action == "list" {
            guard calendars.count <= 1000 else { return try respond(["error": "Too many calendars"]) }
            return try respond(["calendars": calendars.map {
                ["id": $0.calendarIdentifier, "name": $0.title, "writable": $0.allowsContentModifications]
            }])
        }
        let ids = Set(request.ids ?? [])
        let selected = calendars.filter { ids.contains($0.calendarIdentifier) }
        guard !selected.isEmpty && selected.count == ids.count else {
            return try respond(["error": "Calendar is unavailable"])
        }
        if request.action == "read", let start = request.start, let end = request.end {
            let predicate = store.predicateForEvents(
                withStart: Date(timeIntervalSince1970: start / 1000),
                end: Date(timeIntervalSince1970: end / 1000),
                calendars: selected
            )
            var events: [[String: Any]] = []
            var bytes = 0
            var exceeded = false
            store.enumerateEvents(matching: predicate) { event, stop in
                let note = event.notes ?? ""
                let title = event.title ?? ""
                bytes += note.utf8.count + title.utf8.count + 1024
                if events.count >= 1000 || bytes > 3_000_000 {
                    exceeded = true
                    stop.pointee = true
                    return
                }
                let instance = (event.hasRecurrenceRules || event.isDetached)
                    ? event.occurrenceDate.map { "@\($0.timeIntervalSince1970)" } ?? "" : ""
                events.append([
                    "calendarId": event.calendar.calendarIdentifier,
                    "id": event.calendarItemExternalIdentifier + instance,
                    "title": title, "note": note, "allDay": event.isAllDay,
                    "start": event.startDate.timeIntervalSince1970 * 1000,
                    "end": event.endDate.timeIntervalSince1970 * 1000
                ])
            }
            guard !exceeded else { return try respond(["error": "Calendar transfer limit exceeded"]) }
            let existing = (request.existing ?? []).filter { id in
                guard let event = store.calendarItem(withIdentifier: id) as? EKEvent else { return false }
                return ids.contains(event.calendar.calendarIdentifier)
            }
            return try respond(["events": events, "existing": existing])
        }
        if request.action == "create", selected.count == 1, let calendar = selected.first,
           let entries = request.entries, entries.count <= 1000 {
            guard calendar.allowsContentModifications else { return try respond(["error": "No writable calendar"]) }
            try respond(["batch": true])
            try nextLine()
            for entry in entries {
                guard FileManager.default.fileExists(atPath: directory.path) else { return }
                let event = EKEvent(eventStore: store)
                event.calendar = calendar
                event.title = entry.title
                event.notes = entry.note
                event.startDate = Date(timeIntervalSince1970: entry.start / 1000)
                event.endDate = Date(timeIntervalSince1970: entry.end / 1000)
                do {
                    try store.save(event, span: .thisEvent)
                    try respond(["id": entry.id, "eventId": event.calendarItemIdentifier])
                } catch {
                    try respond(["id": entry.id, "error": "Could not save calendar event"])
                }
                try nextLine()
            }
            return
        }
        try respond(["error": "Invalid calendar request"])
    }

}

func authorizationIssue(_ status: EKAuthorizationStatus) -> String? {
    if status == .denied { return "Calendar access denied" }
    if status == .restricted { return "Calendar access restricted" }
    if status == .notDetermined { return "Calendar permission needed" }
    if #available(macOS 14.0, *) {
        if status == .fullAccess { return nil }
        if status == .writeOnly { return "Calendar write-only access" }
    } else if status == .authorized { return nil }
    return "Calendar authorization request failed"
}

@main
struct CalendarAssistant {
    static func main() async {
        guard CommandLine.arguments.count == 2 else { return }
        let directory = URL(fileURLWithPath: CommandLine.arguments[1], isDirectory: true)
        guard directory.lastPathComponent.hasPrefix("dsh-calendar-request-"),
              let attributes = try? FileManager.default.attributesOfItem(atPath: directory.path),
              attributes[.type] as? FileAttributeType == .typeDirectory,
              attributes[.ownerAccountID] as? UInt32 == getuid(),
              attributes[.posixPermissions] as? Int == 0o700,
              let output = try? FileHandle(forWritingTo: directory.appendingPathComponent("response.json")) else { return }
        defer { try? output.close() }
        let operation = Operation(directory: directory, output: output)
        DispatchQueue.global().asyncAfter(deadline: .now() + 55) { exit(EXIT_FAILURE) }
        do {
            try await operation.run()
        } catch {
            try? operation.respond(["error": "Calendar is unavailable"])
        }
    }
}
