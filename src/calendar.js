// 日历日程：本地墙钟「开始日期 + 当天分钟数 + 结束日期」，纯函数，可被 Node 直接单测。
// 支持跨天：endDate 默认等于 date；同一天内结束时间必须晚于开始时间，跨天时 end 可为 0（午夜）。
export const EVENT_TITLE_MAX = 200
export const EVENT_NOTE_MAX = 20000
const DATE_MIN_YEAR = 2000
const DATE_MAX_YEAR = 2100

const text = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '')

/** `YYYY-MM-DD`，必须是真实存在的日期；非法返回空串。 */
export function normalizeDate(value) {
  if (typeof value !== 'string') return ''
  const trimmed = value.trim()
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed)
  if (!match) return ''
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  if (year < DATE_MIN_YEAR || year > DATE_MAX_YEAR) return ''
  const date = new Date(year, month - 1, day)
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return ''
  return trimmed
}

/** 当天分钟数；非法或越界返回 null。 */
export function normalizeMinute(value, min = 0, max = 1440) {
  const number = Number(value)
  if (!Number.isFinite(number)) return null
  const minute = Math.round(number)
  if (minute < min || minute > max) return null
  return minute
}

/** 日程说明超上限时返回可读报错，否则 null。 */
export function eventNoteOverflow(value) {
  if (typeof value !== 'string') return null
  const length = value.trim().length
  return length > EVENT_NOTE_MAX ? `日程说明最多 ${EVENT_NOTE_MAX} 字，当前 ${length} 字，请精简后再写入` : null
}

/** 校验并整理新建/更新日程的输入；返回 `{ ok, value }` 或 `{ ok:false, error }`。 */
export function readEventInput(input) {
  const title = text(input?.title, EVENT_TITLE_MAX)
  if (!title) return { ok: false, error: '日程标题不能为空' }
  const date = normalizeDate(input?.date)
  if (!date) return { ok: false, error: '日程日期无效，需要 YYYY-MM-DD' }
  const rawEndDate = input?.endDate
  const endDate = normalizeDate(rawEndDate === undefined || rawEndDate === '' ? date : rawEndDate)
  if (!endDate) return { ok: false, error: '结束日期无效，需要 YYYY-MM-DD' }
  if (endDate < date) return { ok: false, error: '结束日期不能早于开始日期' }
  const start = normalizeMinute(input?.start, 0, 1439)
  if (start === null) return { ok: false, error: '开始时间无效' }
  const end = normalizeMinute(input?.end, 0, 1440)
  if (end === null) return { ok: false, error: '结束时间无效' }
  if (endDate === date && start >= end) return { ok: false, error: '结束时间要晚于开始时间' }
  const overflow = eventNoteOverflow(input?.note)
  if (overflow) return { ok: false, error: overflow }
  return { ok: true, value: { title, note: text(input?.note, EVENT_NOTE_MAX), date, endDate, start, end } }
}

/**
 * 加载旧数据时使用：非法条目返回 null，由 Board 丢弃；
 * 合法的补上 id/时间戳，taskId 交给 Board 校验是否存在。
 */
export function normalizeEvent(raw) {
  const read = readEventInput(raw)
  if (!read.ok) return null
  const macSource = normalizeMacSource(raw?.macSource)
  const macExports = (Array.isArray(raw?.macExports) ? raw.macExports : [])
    .filter(entry => validMacId(entry?.calendarId) && validMacId(entry?.eventId))
    .map(({ calendarId, eventId }) => ({ calendarId, eventId }))
  return {
    id: text(raw?.id, 80),
    ...read.value,
    taskId: text(raw?.taskId, 80) || null,
    ...(macSource ? { macSource } : {}),
    ...(macExports.length ? { macExports } : {}),
    createdAt: Number(raw?.createdAt) || Date.now(),
    updatedAt: Number(raw?.updatedAt) || Date.now(),
  }
}

const MINUTE_MS = 60_000

/** Return the instant only when this local minute resolves unambiguously. */
export function wallMinuteToInstant(date, minute) {
  if (!normalizeDate(date) || !Number.isInteger(minute) || minute < 0 || minute > 1440) return null
  const civil = Date.parse(date + 'T00:00:00Z') + minute * MINUTE_MS
  const offsets = new Set([-1, 0, 1].map(day => new Date(civil + day * 86_400_000).getTimezoneOffset()))
  const matches = [...offsets].map(offset => civil + offset * MINUTE_MS)
    .filter(instant => instant - new Date(instant).getTimezoneOffset() * MINUTE_MS === civil)
  return matches.length === 1 ? matches[0] : null
}

function localWallMinute(instant) {
  if (!Number.isFinite(instant)) return null
  const local = new Date(instant)
  const wall = new Date(instant - local.getTimezoneOffset() * MINUTE_MS)
  if (!Number.isFinite(wall.getTime())) return null
  const date = wall.toISOString().slice(0, 10)
  const minute = local.getHours() * 60 + local.getMinutes()
  const resolved = wallMinuteToInstant(date, minute)
  return resolved !== null && instant >= resolved && instant < resolved + MINUTE_MS ? { date, minute } : null
}

export function macEventToBoard(event) {
  const start = localWallMinute(event.start)
  const end = localWallMinute(event.end)
  if (!start || !end || event.start >= event.end) return { ok: false }
  return readEventInput({ title: event.title, note: event.note, date: start.date, endDate: end.date, start: start.minute, end: end.minute })
}

export function validMacId(value) {
  return typeof value === 'string' && value.length > 0 && value.length <= 512 && !/[\u0000-\u001f]/.test(value)
}

export function normalizeMacSource(source) {
  if (!validMacId(source?.calendarId) || !validMacId(source?.eventId)) return null
  return { calendarId: source.calendarId, eventId: source.eventId, name: text(source.name, 200) }
}
