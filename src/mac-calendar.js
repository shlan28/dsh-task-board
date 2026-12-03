import { execFile } from 'node:child_process'
import { createHmac, randomBytes } from 'node:crypto'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { macEventToBoard, normalizeDate, validMacId, wallMinuteToInstant } from './calendar.js'

const LIMIT = 1000
const DAY_MS = 86_400_000
const helperSource = fileURLToPath(new URL('./mac-calendar.swift', import.meta.url))
const usage = '<?xml version="1.0" encoding="UTF-8"?><plist version="1.0"><dict>' +
  '<key>CFBundleIdentifier</key><string>com.dsh.task-board.calendar</string>' +
  '<key>CFBundleName</key><string>Task Board</string>' +
  '<key>NSCalendarsUsageDescription</key><string>Read and export selected calendar events.</string>' +
  '<key>NSCalendarsFullAccessUsageDescription</key><string>Read and export selected calendar events.</string></dict></plist>'

function runFile(file, args, options, input) {
  return new Promise((resolve, reject) => {
    const child = execFile(file, args, options, (error, stdout) => {
      if (error) reject(Object.assign(error, { stdout }))
      else resolve(stdout)
    })
    child.stdin?.on('error', () => {})
    child.stdin?.end(input)
  })
}

function parseBatch(raw) {
  if (!raw?.startsWith('{"batch":true}\n')) return null
  const lines = raw.split('\n')
  return { results: lines.slice(1, -1).map(line => JSON.parse(line)) }
}

export function createMacBridge() {
  let binary
  async function compile() {
    const directory = await mkdtemp(join(tmpdir(), 'dsh-calendar-'))
    const executable = join(directory, 'task-board-calendar')
    const plist = join(directory, 'Info.plist')
    try {
      await writeFile(plist, usage, { mode: 0o600 })
      await runFile('/usr/bin/xcrun', ['swiftc', helperSource, '-module-cache-path', join(directory, 'cache'),
        '-Xlinker', '-sectcreate', '-Xlinker', '__TEXT', '-Xlinker', '__info_plist', '-Xlinker', plist, '-o', executable],
      { timeout: 90_000, maxBuffer: 256_000 })
      process.once('exit', () => rmSync(directory, { recursive: true, force: true }))
      return executable
    } catch {
      await rm(directory, { recursive: true, force: true })
      throw new Error('Calendar tools unavailable')
    }
  }

  return async (action, payload = {}) => {
    if (process.platform !== 'darwin') throw new Error('Mac calendar is unavailable')
    binary ??= compile().catch(error => {
      binary = undefined
      throw error
    })
    const executable = await binary
    let result
    try {
      const raw = await runFile(executable, [], { timeout: 60_000, maxBuffer: 20_000_000 }, JSON.stringify({ action, ...payload }))
      result = (action === 'create' ? parseBatch(raw) : null) ?? JSON.parse(raw)
    } catch (error) {
      const partial = action === 'create' && parseBatch(error.stdout)
      if (partial) return partial
      throw new Error(error.killed ? 'Calendar request timed out' : 'Calendar is unavailable')
    }
    if (result.error) throw new Error(result.error)
    return result
  }
}

function transferInput(input) {
  const from = normalizeDate(input.from)
  const to = normalizeDate(input.to)
  const days = (Date.parse(to) - Date.parse(from)) / DAY_MS + 1
  if (!(days >= 1 && days <= 366)) throw new Error('Choose a range of up to 366 days')
  const start = wallMinuteToInstant(from, 0)
  const end = wallMinuteToInstant(to, 1440)
  if (start === null || end === null) throw new Error('Calendar range time is ambiguous')
  const mode = input.mode
  if (mode !== 'import' && mode !== 'export') throw new Error('Invalid calendar request')
  const ids = Array.isArray(input.ids) ? [...new Set(input.ids)].sort() : []
  if (!ids.length || ids.length > LIMIT || !ids.every(validMacId) || (mode === 'export' && ids.length !== 1)) {
    throw new Error('Select a calendar')
  }
  return { from, to, start, end, mode, ids }
}

function withinRange(event, from, to) {
  const end = event.endDate || event.date
  return event.date <= to && (end > from || (end === from && event.end > 0))
}

function eventSignature(event) {
  return JSON.stringify([event.title.trim(), event.note.trim(), event.start, event.end])
}

export function createCalendarTransfer(board, bridge = createMacBridge()) {
  const key = randomBytes(32)
  let running = false

  async function prepare(input) {
    const range = transferInput(input)
    const { ids, from, to, start, end, mode } = range
    const { calendars } = await bridge('list')
    const calendarById = new Map(calendars.map(calendar => [calendar.id, calendar]))
    if (ids.some(id => !calendarById.has(id))) throw new Error('Calendar is unavailable')
    if (mode === 'export' && !calendarById.get(ids[0]).writable) throw new Error('No writable calendar')
    const boardEvents = board.events.filter(event => withinRange(event, from, to))
    if (mode === 'export' && boardEvents.length > LIMIT) throw new Error('Calendar transfer limit exceeded')
    const previous = new Map(boardEvents.map(event => [event.id, event.macExports?.find(entry => entry.calendarId === ids[0])?.eventId]))
    const existingIds = mode === 'export' ? [...new Set([...previous.values()].filter(Boolean))] : []
    const { events, existing } = await bridge('read', { ids, start, end, existing: existingIds })
    const ready = []
    const skipped = []
    const warnings = []
    if (mode === 'import') {
      const seen = new Set(board.events.filter(event => event.macSource)
        .map(({ macSource }) => JSON.stringify([macSource.calendarId, macSource.eventId])))
      for (const event of events) {
        const source = { calendarId: event.calendarId, eventId: event.id, name: calendarById.get(event.calendarId)?.name || '' }
        const identity = JSON.stringify([source.calendarId, source.eventId])
        const entry = { title: event.title.slice(0, 200) }
        const value = event.allDay ? null : macEventToBoard(event)
        const reason = event.allDay ? 'All-day event skipped'
          : !validMacId(event.id) || !value?.ok ? 'Calendar event cannot be represented'
          : seen.has(identity) ? 'Already imported' : ''
        if (reason) {
          skipped.push({ ...entry, reason })
          continue
        }
        seen.add(identity)
        ready.push({ value: value.value, source })
      }
    } else {
      const existingSet = new Set(existing)
      const signatures = new Set(events.filter(event => !event.allDay).map(eventSignature))
      for (const event of boardEvents) {
        const { id, title, note } = event
        const start = wallMinuteToInstant(event.date, event.start)
        const end = wallMinuteToInstant(event.endDate || event.date, event.end)
        const entry = { id, title, note, start, end }
        const mapped = previous.get(id)
        if (mapped && existingSet.has(mapped)) skipped.push({ title, reason: 'Already exported' })
        else if (start === null || end === null || end <= start) skipped.push({ title, reason: 'Calendar event cannot be represented' })
        else {
          if (mapped) warnings.push({ title, reason: 'Previous calendar event is missing' })
          if (signatures.has(eventSignature(entry))) warnings.push({ title, reason: 'Possible duplicate in target calendar' })
          ready.push(entry)
        }
      }
    }
    if (mode === 'import') {
      ready.sort((a, b) => a.source.calendarId.localeCompare(b.source.calendarId) || a.source.eventId.localeCompare(b.source.eventId))
      skipped.sort((a, b) => a.title.localeCompare(b.title) || a.reason.localeCompare(b.reason))
    }
    const token = createHmac('sha256', key).update(JSON.stringify({ range, ready, skipped, warnings })).digest('hex')
    return { range, token, ready, skipped, warnings }
  }

  return {
    async list() {
      return bridge('list')
    },
    async preview(input) {
      const { token, ready, skipped, warnings } = await prepare(input)
      return { token, count: ready.length, skipped, warnings }
    },
    async confirm(input) {
      if (running) throw new Error('Calendar transfer in progress')
      running = true
      try {
        const { range, token, ready, skipped, warnings } = await prepare(input)
        if (input.token !== token) throw new Error('Calendar preview changed')
        const failed = []
        let added = 0
        if (range.mode === 'import') {
          for (const { value, source } of ready) {
            const result = board.importMacEvent(value, source)
            if (result.skipped) skipped.push({ title: value.title, reason: 'Already imported' })
            else if (result.ok) added += 1
            else failed.push({ title: value.title, reason: 'Calendar event cannot be represented' })
          }
        } else if (ready.length) {
          const { results } = await bridge('create', { ids: range.ids, entries: ready })
          const byId = new Map(results.map(result => [result.id, result]))
          for (const { id, title } of ready) {
            const result = byId.get(id)
            if (!validMacId(result?.eventId)) failed.push({ title, reason: 'Could not save calendar event' })
            else {
              board.recordMacExport(id, range.ids[0], result.eventId)
              added += 1
            }
          }
        }
        if (added) await board.flushNow()
        return { added, skipped, failed, warnings }
      } finally {
        running = false
      }
    },
  }
}
