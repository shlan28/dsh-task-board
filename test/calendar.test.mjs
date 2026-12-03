import test from 'node:test'
import assert from 'node:assert/strict'
import {
  EVENT_NOTE_MAX,
  eventNoteOverflow,
  normalizeDate,
  normalizeEvent,
  normalizeMinute,
  readEventInput,
} from '../src/calendar.js'

test('日期：只接受真实存在的 YYYY-MM-DD', () => {
  assert.equal(normalizeDate('2026-12-02'), '2026-12-02')
  assert.equal(normalizeDate(' 2026-12-02 '), '2026-12-02')
  assert.equal(normalizeDate('2026-02-29'), '')
  assert.equal(normalizeDate('2026-13-01'), '')
  assert.equal(normalizeDate('2026-12-32'), '')
  assert.equal(normalizeDate('1999-12-31'), '')
  assert.equal(normalizeDate('12/02/2026'), '')
  assert.equal(normalizeDate(20261202), '')
})

test('分钟：取整并按上下界裁剪，越界返回 null', () => {
  assert.equal(normalizeMinute(570), 570)
  assert.equal(normalizeMinute('570'), 570)
  assert.equal(normalizeMinute(570.4), 570)
  assert.equal(normalizeMinute(0), 0)
  assert.equal(normalizeMinute(1440), 1440)
  assert.equal(normalizeMinute(-1, 0, 1440), null)
  assert.equal(normalizeMinute(1441, 0, 1440), null)
  assert.equal(normalizeMinute('abc'), null)
})

test('输入：合法日程整理后去掉标题/说明首尾空白', () => {
  const result = readEventInput({ title: '  站会  ', note: '  带材料  ', date: '2026-12-02', start: 570, end: 630 })
  assert.equal(result.ok, true)
  assert.deepEqual(result.value, { title: '站会', note: '带材料', date: '2026-12-02', endDate: '2026-12-02', start: 570, end: 630 })
})

test('输入：标题必填、日期合法、结束晚于开始、越界时间拒绝', () => {
  const base = { title: '站会', date: '2026-12-02', start: 570, end: 630 }
  assert.equal(readEventInput({ ...base, title: '  ' }).error, '日程标题不能为空')
  assert.equal(readEventInput({ ...base, date: '2026-02-30' }).error, '日程日期无效，需要 YYYY-MM-DD')
  assert.equal(readEventInput({ ...base, start: 630, end: 570 }).error, '结束时间要晚于开始时间')
  assert.equal(readEventInput({ ...base, start: 0, end: 1441 }).error, '结束时间无效')
  assert.equal(readEventInput({ ...base, start: -30 }).error, '开始时间无效')
})

test('输入：跨天日程保留 endDate，跨天时允许在结束日 00:00 结束', () => {
  const cross = readEventInput({
    title: '出差',
    note: '',
    date: '2026-12-02',
    endDate: '2026-12-04',
    start: 1080,
    end: 600,
  })
  assert.equal(cross.ok, true)
  assert.deepEqual(cross.value, { title: '出差', note: '', date: '2026-12-02', endDate: '2026-12-04', start: 1080, end: 600 })

  const midnight = readEventInput({
    title: '跨夜',
    note: '',
    date: '2026-12-02',
    endDate: '2026-12-03',
    start: 1380,
    end: 0,
  })
  assert.equal(midnight.ok, true)
  assert.equal(midnight.value.end, 0)
})

test('输入：结束日期不能早于开始日期，同日 00:00 结束仍拒绝', () => {
  const base = { title: '站会', note: '', date: '2026-12-02', start: 570, end: 630 }
  assert.equal(readEventInput({ ...base, endDate: '2026-12-01' }).error, '结束日期不能早于开始日期')
  assert.equal(readEventInput({ ...base, endDate: '2026-02-30' }).error, '结束日期无效，需要 YYYY-MM-DD')
  assert.equal(readEventInput({ ...base, end: 0 }).error, '结束时间要晚于开始时间')
})

test('输入：说明超长报错，标题静默截到 200 字', () => {
  const longNote = 'a'.repeat(EVENT_NOTE_MAX + 1)
  assert.match(eventNoteOverflow(longNote), /日程说明最多/)
  const result = readEventInput({ title: '长'.repeat(250), note: '', date: '2026-12-02', start: 0, end: 60 })
  assert.equal(result.ok, true)
  assert.equal(result.value.title.length, 200)
})

test('加载：合法日程补 id 与时间戳，保留 taskId', () => {
  const event = normalizeEvent({
    id: 'e_1',
    title: '周会',
    note: '材料',
    date: '2026-12-02',
    endDate: '2026-12-03',
    start: 540,
    end: 600,
    taskId: 't_1',
    createdAt: 1000,
    updatedAt: 2000,
  })
  assert.deepEqual(event, {
    id: 'e_1',
    title: '周会',
    note: '材料',
    date: '2026-12-02',
    endDate: '2026-12-03',
    start: 540,
    end: 600,
    taskId: 't_1',
    createdAt: 1000,
    updatedAt: 2000,
  })
  assert.equal(normalizeEvent({ title: '坏日期', date: '2026-02-30', start: 0, end: 60 }), null)
})

test('Mac 日程保留跨午夜的墙钟日期', async () => {
  const { macEventToBoard, wallMinuteToInstant } = await import('../src/calendar.js')
  const start = wallMinuteToInstant('2026-12-02', 1380)
  const end = wallMinuteToInstant('2026-12-03', 60)
  assert.deepEqual(macEventToBoard({ title: '跨夜', start, end }).value, {
    title: '跨夜', note: '', date: '2026-12-02', endDate: '2026-12-03', start: 1380, end: 60,
  })
})

test('夏令时缺口和重复分钟不能导出', async () => {
  const { execFileSync } = await import('node:child_process')
  const moduleUrl = new URL('../src/calendar.js', import.meta.url).href
  const result = execFileSync(process.execPath, ['--input-type=module', '-e', `
    import { wallMinuteToInstant } from ${JSON.stringify(moduleUrl)}
    console.log(JSON.stringify([
      wallMinuteToInstant('2026-03-08', 150),
      wallMinuteToInstant('2026-11-01', 90),
      wallMinuteToInstant('2026-11-01', 180),
    ]))
  `], { env: { ...process.env, TZ: 'America/New_York' } })
  assert.deepEqual(JSON.parse(result), [null, null, Date.parse('2026-11-01T08:00:00Z')])
})
