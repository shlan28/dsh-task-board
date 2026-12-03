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

func respond(_ data: [String: Any]) throws {
    let output = try JSONSerialization.data(withJSONObject: data)
    FileHandle.standardOutput.write(output)
}

func authorized(_ store: EKEventStore) -> Bool {
    let status = EKEventStore.authorizationStatus(for: .event)
    if status == .denied || status == .restricted { return false }
    if #available(macOS 14.0, *) {
        if status == .fullAccess { return true }
    } else if status == .authorized { return true }

    let finished = DispatchSemaphore(value: 0)
    var allowed = false
    let completion: EKEventStoreRequestAccessCompletionHandler = { granted, _ in
        allowed = granted
        finished.signal()
    }
    if #available(macOS 14.0, *) {
        store.requestFullAccessToEvents(completion: completion)
    } else {
        store.requestAccess(to: .event, completion: completion)
    }
    return finished.wait(timeout: .now() + 45) == .success && allowed
}

func run() throws {
    let request = try JSONDecoder().decode(Request.self, from: FileHandle.standardInput.readDataToEndOfFile())
    let store = EKEventStore()
    guard authorized(store) else { return try respond(["error": "Calendar access denied"]) }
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
        FileHandle.standardOutput.write(Data([10]))
        for entry in entries {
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
            FileHandle.standardOutput.write(Data([10]))
        }
        return
    }
    try respond(["error": "Invalid calendar request"])
}

do {
    try run()
} catch {
    try? respond(["error": "Calendar is unavailable"])
}
