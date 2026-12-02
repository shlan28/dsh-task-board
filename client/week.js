// 周历用的纯函数：日期键、周起点、吸附、重叠分列与刻度格式化。
// 不依赖 React / DOM，Node 可以直接 import 做单测。
const pad2 = value => String(value).padStart(2, '0')

/** Date → 本地日期键 `YYYY-MM-DD`。 */
export function dateKey(date = new Date()) {
  const value = date instanceof Date ? date : new Date(date)
  if (Number.isNaN(value.getTime())) return ''
  return `${value.getFullYear()}-${pad2(value.getMonth() + 1)}-${pad2(value.getDate())}`
}

/** 本地日期键 → Date（当天 0 点）；非法返回 null。 */
export function parseDateKey(key) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(typeof key === 'string' ? key.trim() : '')
  if (!match) return null
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const date = new Date(year, month - 1, day)
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null
  return date
}

/** 日期键加减自然日；跨月/跨年由 Date 处理。 */
export function addDays(key, days) {
  const date = parseDateKey(key)
  if (!date) return ''
  date.setDate(date.getDate() + (Number(days) || 0))
  return dateKey(date)
}

/** 所在周的周一（周一为一周起点）；非法输入返回空串。 */
export function startOfWeek(key) {
  const date = parseDateKey(key)
  if (!date) return ''
  date.setDate(date.getDate() - ((date.getDay() + 6) % 7))
  return dateKey(date)
}

/** 从 key 所在周的周一起，返回 7 个日期键。 */
export function weekDays(key) {
  const start = startOfWeek(key)
  if (!start) return []
  return Array.from({ length: 7 }, (_, index) => addDays(start, index))
}

export function todayKey(now = new Date()) {
  return dateKey(now)
}

/** 把分钟向下吸附到 step 的倍数；限制在 [0, 1440 - step]，避免默认时长越界。 */
export function snapMinutes(minutes, step = 30) {
  const number = Number(minutes)
  const size = Number(step) > 0 ? Number(step) : 30
  if (!Number.isFinite(number)) return 0
  return Math.max(0, Math.min(1440 - size, Math.floor(number / size) * size))
}

/** 某一天的日程，按开始时间、结束时间、创建时间排序。 */
export function dayEvents(events, key) {
  if (!Array.isArray(events)) return []
  return events
    .filter(event => event && event.date === key && Number.isFinite(Number(event.start)) && Number.isFinite(Number(event.end)))
    .slice()
    .sort(
      (a, b) =>
        Number(a.start) - Number(b.start) ||
        Number(a.end) - Number(b.end) ||
        (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0),
    )
}

/** 日程在结束日缺省 endDate 时按同日处理。 */
export function eventEndDate(event) {
  return typeof event?.endDate === 'string' && event.endDate ? event.endDate : event?.date || ''
}

/** 这条日程是否覆盖某一天（跨天日程会覆盖中间几天）；用于周计数与切段。 */
export function eventOnDay(event, day) {
  if (!event || typeof event.date !== 'string' || typeof day !== 'string') return false
  const start = Number(event.start)
  const end = Number(event.end)
  if (!Number.isFinite(start) || !Number.isFinite(end)) return false
  const endDate = eventEndDate(event)
  if (!endDate || event.date > day || endDate < day) return false
  const segmentStart = event.date === day ? start : 0
  const segmentEnd = endDate === day ? end : 1440
  return segmentEnd > segmentStart
}

/**
 * 把覆盖某一天的日程切成当天可见的片段：
 * start/end 是 0–1440 的当天分钟，continuedBefore/After 表示跨天继续。
 * 返回项仍带原 event，供打开详情与关联任务使用。
 */
export function daySegments(events, day) {
  if (!Array.isArray(events)) return []
  const segments = []
  for (const event of events) {
    if (!eventOnDay(event, day)) continue
    const endDate = eventEndDate(event)
    segments.push({
      event,
      start: event.date === day ? Number(event.start) : 0,
      end: endDate === day ? Number(event.end) : 1440,
      continuedBefore: event.date < day,
      continuedAfter: endDate > day,
    })
  }
  return segments.sort(
    (a, b) =>
      a.start - b.start ||
      a.end - b.end ||
      (Number(a.event.createdAt) || 0) - (Number(b.event.createdAt) || 0),
  )
}

/**
 * 把一天里重叠的日程分列：先按开始时间聚成重叠组，组内贪心分配列号。
 * 返回 [{ event, column, columns }]，column/columns 用于算左边距和宽度。
 */
export function layoutDay(events) {
  const list = (Array.isArray(events) ? events : [])
    .filter(event => event && Number.isFinite(Number(event.start)) && Number.isFinite(Number(event.end)))
    .slice()
    .sort(
      (a, b) =>
        Number(a.start) - Number(b.start) ||
        Number(a.end) - Number(b.end) ||
        (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0),
    )
  const out = []
  let group = []
  let groupEnd = -1

  const flush = () => {
    if (!group.length) return
    const firstIndex = out.length
    const columnEnds = []
    for (const event of group) {
      let column = columnEnds.findIndex(end => end <= event.start)
      if (column === -1) {
        column = columnEnds.length
        columnEnds.push(event.end)
      } else {
        columnEnds[column] = Math.max(columnEnds[column], event.end)
      }
      out.push({ event, column, columns: columnEnds.length })
    }
    for (let index = firstIndex; index < out.length; index += 1) out[index].columns = columnEnds.length
    group = []
    groupEnd = -1
  }

  for (const event of list) {
    if (group.length && event.start >= groupEnd) flush()
    group.push(event)
    groupEnd = Math.max(groupEnd, event.end)
  }
  flush()
  return out
}

/** 小时高度：让 8:00–24:00 正好放进一屏，夹取 38–56px。 */
export function hourHeightFor(bodyHeight) {
  const height = Number(bodyHeight)
  if (!Number.isFinite(height) || height <= 0) return 48
  return Math.max(38, Math.min(56, height / 16))
}

/** 分钟 → `HH:MM`（24 小时制，1440 显示为 24:00）。 */
export function formatClock(minutes) {
  const number = Number(minutes)
  if (!Number.isFinite(number)) return ''
  const value = Math.max(0, Math.min(1440, Math.round(number)))
  return `${pad2(Math.floor(value / 60))}:${pad2(value % 60)}`
}

/** `HH:MM` → 分钟；含 24:00。非法返回 null。 */
export function parseClock(value) {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(typeof value === 'string' ? value.trim() : '')
  if (!match) return null
  return Number(match[1]) * 60 + Number(match[2])
}

/** 周范围文案：同年只显示月/日，跨年带上年份。 */
export function formatWeekRange(days, locale = 'zh-CN') {
  if (!Array.isArray(days) || !days.length) return ''
  const first = parseDateKey(days[0])
  const last = parseDateKey(days[days.length - 1])
  if (!first || !last) return ''
  try {
    const formatter = new Intl.DateTimeFormat(locale, {
      ...(first.getFullYear() === last.getFullYear() ? {} : { year: 'numeric' }),
      month: 'short',
      day: 'numeric',
    })
    return `${formatter.format(first)} – ${formatter.format(last)}`
  } catch {
    return `${days[0]} – ${days[days.length - 1]}`
  }
}

/** 星期短名，跟随界面语言。 */
export function weekdayLabel(key, locale = 'zh-CN') {
  const date = parseDateKey(key)
  if (!date) return ''
  try {
    return new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(date)
  } catch {
    return ''
  }
}

/** 列头日期 `M/D`。 */
export function dayNumber(key) {
  const date = parseDateKey(key)
  if (!date) return ''
  return `${date.getMonth() + 1}/${date.getDate()}`
}
