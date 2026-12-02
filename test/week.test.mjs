import test from 'node:test'
import assert from 'node:assert/strict'
import {
  addDays,
  dateKey,
  dayEvents,
  dayNumber,
  daySegments,
  eventOnDay,
  formatClock,
  formatWeekRange,
  hourHeightFor,
  layoutDay,
  parseClock,
  parseDateKey,
  snapMinutes,
  startOfWeek,
  todayKey,
  weekdayLabel,
  weekDays,
} from '../client/week.js'

const DAYS = ['2026-11-30', '2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05', '2026-12-06']

test('日期键：本地日期读写，非法值返回空', () => {
  assert.equal(dateKey(new Date(2026, 11, 2)), '2026-12-02')
  assert.equal(dateKey(new Date('nope')), '')
  assert.equal(todayKey(new Date(2026, 0, 5)), '2026-01-05')
  assert.equal(parseDateKey('2026-12-02').getDate(), 2)
  assert.equal(parseDateKey('2026-02-30'), null)
  assert.equal(parseDateKey('2026-12-2'), null)
})

test('加减天：跨月、跨年', () => {
  assert.equal(addDays('2026-11-30', 1), '2026-12-01')
  assert.equal(addDays('2026-12-31', 1), '2027-01-01')
  assert.equal(addDays('2026-01-01', -1), '2025-12-31')
  assert.equal(addDays('坏日期', 1), '')
})

test('周起点：周一为一周开始，周日回退 6 天', () => {
  assert.equal(startOfWeek('2026-12-02'), '2026-11-30')
  assert.equal(startOfWeek('2026-11-30'), '2026-11-30')
  assert.equal(startOfWeek('2026-12-06'), '2026-11-30')
  assert.equal(startOfWeek('2026-01-01'), '2025-12-29')
})

test('一周 7 天键', () => {
  assert.deepEqual(weekDays('2026-12-02'), DAYS)
  assert.deepEqual(weekDays('2026-11-30'), DAYS)
  assert.deepEqual(weekDays('bad'), [])
})

test('吸附：向下取 30 分钟，限制在 0–23:30', () => {
  assert.equal(snapMinutes(550), 540)
  assert.equal(snapMinutes(570), 570)
  assert.equal(snapMinutes(1430), 1410)
  assert.equal(snapMinutes(-5), 0)
  assert.equal(snapMinutes('abc'), 0)
})

test('某天日程：过滤日期并按开始时间排序', () => {
  const events = [
    { id: 'b', date: '2026-12-02', start: 600, end: 660 },
    { id: 'a', date: '2026-12-02', start: 540, end: 570 },
    { id: 'c', date: '2026-12-03', start: 0, end: 60 },
  ]
  assert.deepEqual(dayEvents(events, '2026-12-02').map(event => event.id), ['a', 'b'])
  assert.deepEqual(dayEvents(null, '2026-12-02'), [])
})

test('跨天：eventOnDay 覆盖开始、中间、结束日，边界日结束不越界', () => {
  const event = { date: '2026-12-01', endDate: '2026-12-03', start: 1080, end: 600 }
  assert.equal(eventOnDay(event, '2026-11-30'), false)
  assert.equal(eventOnDay(event, '2026-12-01'), true)
  assert.equal(eventOnDay(event, '2026-12-02'), true)
  assert.equal(eventOnDay(event, '2026-12-03'), true)
  assert.equal(eventOnDay(event, '2026-12-04'), false)
  // 缺省 endDate 仍按同日
  assert.equal(eventOnDay({ date: '2026-12-02', start: 540, end: 600 }, '2026-12-02'), true)
})

test('跨天切段：开始日 18:00–24:00、中间全天、结束日 0:00–10:00', () => {
  const event = { date: '2026-12-01', endDate: '2026-12-03', start: 1080, end: 600, createdAt: 1 }
  assert.deepEqual(daySegments([event], '2026-12-01').map(s => [s.start, s.end, s.continuedBefore, s.continuedAfter]), [[1080, 1440, false, true]])
  assert.deepEqual(daySegments([event], '2026-12-02').map(s => [s.start, s.end, s.continuedBefore, s.continuedAfter]), [[0, 1440, true, true]])
  assert.deepEqual(daySegments([event], '2026-12-03').map(s => [s.start, s.end, s.continuedBefore, s.continuedAfter]), [[0, 600, true, false]])
  assert.deepEqual(daySegments([event], '2026-12-04'), [])
})

test('跨天切段：结束日 00:00 时不在结束日产生零长度片段', () => {
  const event = { date: '2026-12-02', endDate: '2026-12-03', start: 1380, end: 0 }
  assert.deepEqual(daySegments([event], '2026-12-02').map(s => [s.start, s.end, s.continuedAfter]), [[1380, 1440, true]])
  assert.deepEqual(daySegments([event], '2026-12-03'), [])
})

test('重叠分列：不重叠各占一列', () => {
  const layout = layoutDay([
    { id: 'a', start: 540, end: 600 },
    { id: 'b', start: 600, end: 660 },
  ])
  assert.deepEqual(layout.map(entry => [entry.column, entry.columns]), [[0, 1], [0, 1]])
})

test('重叠分列：两段重叠各占一列', () => {
  const layout = layoutDay([
    { id: 'a', start: 540, end: 600 },
    { id: 'b', start: 570, end: 630 },
  ])
  assert.deepEqual(layout.map(entry => [entry.event.id, entry.column, entry.columns]), [
    ['a', 0, 2],
    ['b', 1, 2],
  ])
})

test('重叠分列：链式重叠共享列宽，下一组复位', () => {
  const layout = layoutDay([
    { id: 'a', start: 540, end: 600 },
    { id: 'b', start: 570, end: 660 },
    { id: 'c', start: 630, end: 690 },
    { id: 'd', start: 720, end: 780 },
  ])
  assert.deepEqual(layout.map(entry => [entry.event.id, entry.column, entry.columns]), [
    ['a', 0, 2],
    ['b', 1, 2],
    ['c', 0, 2],
    ['d', 0, 1],
  ])
})

test('小时高度：让 16 小时一屏，夹取 38–56', () => {
  assert.equal(hourHeightFor(768), 48)
  assert.equal(hourHeightFor(100), 38)
  assert.equal(hourHeightFor(2000), 56)
  assert.equal(hourHeightFor(0), 48)
  assert.equal(hourHeightFor('x'), 48)
})

test('时钟格式：24 小时制，1440 显示 24:00', () => {
  assert.equal(formatClock(0), '00:00')
  assert.equal(formatClock(570), '09:30')
  assert.equal(formatClock(1440), '24:00')
  assert.equal(parseClock('09:30'), 570)
  assert.equal(parseClock('24:00'), null)
  assert.equal(parseClock('9:30'), null)
})

test('周范围文案：同年省略年份，跨年带年份', () => {
  const sameYear = formatWeekRange(DAYS, 'zh-CN')
  assert.ok(sameYear.includes('11月30日'), sameYear)
  assert.ok(sameYear.includes('12月6日'), sameYear)
  const crossYear = formatWeekRange(['2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02', '2027-01-03'], 'zh-CN')
  assert.ok(crossYear.includes('2026'), crossYear)
  assert.ok(crossYear.includes('2027'), crossYear)
})

test('列头：星期与 M/D', () => {
  assert.equal(weekdayLabel('2026-12-02', 'zh-CN'), '周三')
  assert.equal(dayNumber('2026-12-02'), '12/2')
  assert.equal(weekdayLabel('bad', 'zh-CN'), '')
  assert.equal(dayNumber('bad'), '')
})
