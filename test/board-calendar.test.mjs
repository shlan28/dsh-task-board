import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Board, DEFAULT_SPACE_ID } from '../src/board.js'

async function withBoard(fn) {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-task-board-calendar-'))
  try {
    const board = await new Board(dir).load()
    return await fn(board, dir)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

const eventInput = (title, extra = {}) => ({
  title,
  date: '2026-12-02',
  start: 570,
  end: 630,
  ...extra,
})

test('日程：新建后进入 list，revision 变化，并随看板落盘', async () => {
  await withBoard(async (board, dir) => {
    const revision = board.revision
    const result = board.addEvent(eventInput('站会'))
    assert.equal(result.ok, true)
    assert.ok(result.event.id.startsWith('e_'))
    assert.ok(board.revision > revision)
    assert.deepEqual(board.list().events.map(event => event.id), [result.event.id])

    await board.flushNow()
    const saved = JSON.parse(await readFile(join(dir, 'board.json'), 'utf8'))
    assert.equal(saved.version, 6)
    assert.equal(saved.events.length, 1)
    assert.equal(saved.events[0].title, '站会')
    assert.equal(saved.events[0].endDate, '2026-12-02')
  })
})

test('日程：非法输入不落盘，更新只改给的字段', async () => {
  await withBoard(async board => {
    const added = board.addEvent(eventInput('站会'))
    const bad = board.addEvent({ ...eventInput('重叠'), start: 600, end: 600 })
    assert.equal(bad.ok, false)
    assert.equal(board.events.length, 1)

    const updated = board.updateEvent(added.event.id, { title: '改名为周会', end: 660 })
    assert.equal(updated.ok, true)
    assert.equal(updated.event.title, '改名为周会')
    assert.equal(updated.event.start, 570)
    assert.equal(updated.event.end, 660)
    assert.equal(updated.event.date, '2026-12-02')

    const invalid = board.updateEvent(added.event.id, { end: 500 })
    assert.equal(invalid.ok, false)
    assert.equal(board.findEvent(added.event.id).end, 660)
  })
})

test('日程：跨天日程保留 endDate，更新可改成跨天', async () => {
  await withBoard(async board => {
    const added = board.addEvent({ ...eventInput('出差'), endDate: '2026-12-04', start: 1080, end: 600 })
    assert.equal(added.ok, true)
    assert.equal(added.event.endDate, '2026-12-04')
    assert.equal(added.event.start, 1080)

    const updated = board.updateEvent(added.event.id, { endDate: '2026-12-05', end: 0 })
    assert.equal(updated.ok, true)
    assert.equal(updated.event.endDate, '2026-12-05')
    assert.equal(updated.event.end, 0)

    const bad = board.updateEvent(added.event.id, { endDate: '2026-12-01' })
    assert.equal(bad.ok, false)
    assert.equal(bad.error, '结束日期不能早于开始日期')
  })
})

test('日程：删除后 list 里不再出现', async () => {
  await withBoard(async board => {
    const added = board.addEvent(eventInput('站会'))
    assert.equal(board.removeEvent(added.event.id).ok, true)
    assert.equal(board.events.length, 0)
    assert.equal(board.removeEvent('e_missing').ok, false)
  })
})

test('关联：一条日程只能建一次任务，删任务自动解绑', async () => {
  await withBoard(async board => {
    const event = board.addEvent(eventInput('站会')).event
    const task = board.add({ title: '站会', column: 'todo' })
    const linked = board.linkEventTask(event.id, task.id)
    assert.equal(linked.ok, true)
    assert.equal(board.findEvent(event.id).taskId, task.id)

    const again = board.linkEventTask(event.id, task.id)
    assert.equal(again.ok, false)
    assert.match(again.error, /已经关联/)

    board.remove(task.id)
    assert.equal(board.findEvent(event.id).taskId, null)
  })
})

test('关联：清空已完成的卡也给日程解绑', async () => {
  await withBoard(async board => {
    const event = board.addEvent(eventInput('站会')).event
    const task = board.add({ title: '站会', column: 'done' })
    board.linkEventTask(event.id, task.id)
    assert.equal(board.clearDone(DEFAULT_SPACE_ID), 1)
    assert.equal(board.findEvent(event.id).taskId, null)
  })
})

test('迁移：v4 文件加载后升到 v5，events 为空数组', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-task-board-calendar-migrate-'))
  try {
    const old = {
      version: 4,
      spaces: [{ id: DEFAULT_SPACE_ID, name: '', order: 0, queue: null }],
      activeSpaceId: DEFAULT_SPACE_ID,
      tasks: [],
    }
    await writeFile(join(dir, 'board.json'), JSON.stringify(old), 'utf8')
    const board = await new Board(dir).load()
    assert.equal(board.events.length, 0)
    await board.flushNow()
    const saved = JSON.parse(await readFile(join(dir, 'board.json'), 'utf8'))
    assert.equal(saved.version, 6)
    assert.deepEqual(saved.events, [])
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('迁移：事件的 taskId 指向不存在的任务时自动清空', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-task-board-calendar-orphan-'))
  try {
    const file = {
      version: 5,
      spaces: [{ id: DEFAULT_SPACE_ID, name: '', order: 0, queue: null }],
      activeSpaceId: DEFAULT_SPACE_ID,
      tasks: [],
      events: [
        { id: 'e_1', title: '孤儿', date: '2026-12-02', start: 0, end: 60, taskId: 't_missing', createdAt: 1, updatedAt: 1 },
      ],
    }
    await writeFile(join(dir, 'board.json'), JSON.stringify(file), 'utf8')
    const board = await new Board(dir).load()
    assert.equal(board.findEvent('e_1').taskId, null)
    assert.equal(board.findEvent('e_1').endDate, '2026-12-02')
    await board.flushNow()
    const saved = JSON.parse(await readFile(join(dir, 'board.json'), 'utf8'))
    assert.equal(saved.version, 6)
    assert.equal(saved.events[0].taskId, null)
    assert.equal(saved.events[0].endDate, '2026-12-02')
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('Mac 来源和目标映射可重载，普通 CRUD 无权伪造，快照只公开来源分类', async () => {
  await withBoard(async (board, dir) => {
    const source = { calendarId: 'source', eventId: 'native-event', name: '工作' }
    const local = board.addEvent({ ...eventInput('本地'), macSource: source }).event
    const imported = board.importMacEvent(eventInput('导入'), source).event
    assert.equal(board.importMacEvent(eventInput('重复'), source).skipped, true)
    board.recordMacExport(imported.id, 'target', 'exported')
    board.updateEvent(imported.id, { macSource: null, macExports: [], title: '已改名' })
    await board.flushNow()
    const reloaded = await new Board(dir).load()
    assert.equal(reloaded.findEvent(local.id).macSource, undefined)
    assert.deepEqual(reloaded.findEvent(imported.id).macSource, source)
    assert.deepEqual(reloaded.findEvent(imported.id).macExports, [{ calendarId: 'target', eventId: 'exported' }])
    const publicEvent = reloaded.list().events.find(event => event.id === imported.id)
    assert.deepEqual(publicEvent.macSource, { calendarId: 'source', name: '工作' })
    assert.equal(publicEvent.macExports, undefined)
  })
})
