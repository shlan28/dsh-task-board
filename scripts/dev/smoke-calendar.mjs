#!/usr/bin/env node
// 本地冒烟：日历日程的四个 op（新增 / 编辑 / 删除 / 转任务）与 state 快照。
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const home = await mkdtemp(join(tmpdir(), 'dsh-task-board-calendar-smoke-'))
process.env.DSH_HOME = home
const disposers = []
let requestHandler = null

const ctx = {
  logger: { warn: (...args) => console.error('[log]', ...args.map(String)) },
  get(name) {
    if (name === 'connection') return { requestRejection: () => 0 }
    if (name === 'workingDirectory') return { defaultDirectory: home, get: () => home }
    if (name === 'workspaceRegistry') return { list: () => [] }
    if (name === 'sessions') return { get: () => null }
    if (name === 'schedule') return null
    return null
  },
  effect(fn) {
    const dispose = fn?.()
    if (typeof dispose === 'function') disposers.push(dispose)
  },
  on() {
    return () => {}
  },
  webServer: {
    register: spec => ((requestHandler = spec.handler), () => {}),
  },
  systemPrompt: { section: () => () => {} },
}

const { apply } = await import('/Users/shilu/Documents/deepseek-harness/default-workspace/dsh-task-board/src/host.js')
apply(ctx)

function call(method, path, body) {
  return new Promise((resolve, reject) => {
    const payload = body === undefined ? '' : JSON.stringify(body)
    const req = {
      url: path,
      method,
      headers: {},
      async *[Symbol.asyncIterator]() {
        if (payload) yield Buffer.from(payload)
      },
    }
    const res = {
      statusCode: 200,
      setHeader() {},
      end(text) {
        try {
          resolve(JSON.parse(text))
        } catch (error) {
          reject(error)
        }
      },
    }
    Promise.resolve(requestHandler(req, res)).catch(reject)
  })
}

const state = () => call('GET', '/task-board/state')
const assert = (condition, message) => {
  if (!condition) throw new Error(`断言失败：${message}`)
  console.log('✔', message)
}

try {
  const base = { title: '周会', note: '带材料', date: '2026-12-02', start: 570, end: 630 }
  const created = await call('POST', '/task-board/op', { op: 'addEvent', ...base })
  assert(created.ok === true, '新建日程成功')
  assert(created.event?.id?.startsWith('e_'), '日程 id 有 e_ 前缀')
  assert(created.event?.taskId === null, '单独建的日程默认不关联任务')

  const standaloneState = await state()
  assert(standaloneState.events?.length === 1, 'state 返回 events')
  assert(standaloneState.tasks.length === 0, '单独建日程不会产生任务')

  const withTask = await call('POST', '/task-board/op', {
    op: 'addEvent',
    ...base,
    title: '评审',
    start: 840,
    end: 900,
    createTask: true,
  })
  assert(withTask.ok === true, '建日程并同时建任务成功')
  assert(withTask.task?.title === '评审', '任务标题复制自日程')
  assert(withTask.event?.taskId === withTask.task.id, '日程与任务已关联')

  const afterCreate = await state()
  const linkedEvent = afterCreate.events.find(event => event.id === withTask.event.id)
  assert(linkedEvent?.taskId === withTask.task.id, 'state 里的日程带着关联任务')
  assert(afterCreate.tasks.some(task => task.id === withTask.task.id), 'state 里有新建的任务')

  const updated = await call('POST', '/task-board/op', {
    op: 'updateEvent',
    id: created.event.id,
    title: '周会（改）',
    end: 645,
  })
  assert(updated.ok === true && updated.event.title === '周会（改）' && updated.event.start === 570, '编辑只改给的字段')

  const bad = await call('POST', '/task-board/op', { op: 'updateEvent', id: created.event.id, end: 500 })
  assert(bad.ok === false, '结束早于开始时拒绝更新')

  const duplicate = await call('POST', '/task-board/op', { op: 'eventToTask', id: withTask.event.id })
  assert(duplicate.ok === false, '已关联的日程不能重复建任务')

  const second = await call('POST', '/task-board/op', { op: 'eventToTask', id: created.event.id })
  assert(second.ok === true && second.task?.title === '周会（改）', '已有日程可以转成任务')
  const linkedAgain = await state()
  assert(linkedAgain.events.find(event => event.id === created.event.id)?.taskId === second.task.id, '转任务后日程写回关联')

  const removedTask = await call('POST', '/task-board/op', { op: 'remove', id: second.task.id })
  assert(removedTask.ok === true, '删任务成功')
  const afterRemove = await state()
  assert(afterRemove.events.find(event => event.id === created.event.id)?.taskId === null, '删任务后日程自动解绑')

  const removedEvent = await call('POST', '/task-board/op', { op: 'removeEvent', id: created.event.id })
  assert(removedEvent.ok === true, '删日程成功')
  const afterRemoveEvent = await state()
  assert(!afterRemoveEvent.events.some(event => event.id === created.event.id), '删日程后 state 里不再出现')
  assert(afterRemoveEvent.events.some(event => event.id === withTask.event.id), '删日程不影响另一条日程')

  // 跨天日程
  const cross = await call('POST', '/task-board/op', {
    op: 'addEvent',
    title: '跨天出差',
    note: '',
    date: '2026-12-02',
    endDate: '2026-12-04',
    start: 1080,
    end: 600,
  })
  assert(cross.ok === true && cross.event.endDate === '2026-12-04', '跨天日程保存 endDate')
  const badCross = await call('POST', '/task-board/op', {
    op: 'addEvent',
    title: '倒序跨天',
    note: '',
    date: '2026-12-02',
    endDate: '2026-12-01',
    start: 600,
    end: 700,
  })
  assert(badCross.ok === false, '结束日期早于开始日期被拒绝')
  const afterCross = await state()
  assert(afterCross.events.find(event => event.id === cross.event.id)?.endDate === '2026-12-04', 'state 保留跨天日程的 endDate')

  // 从日程建任务时指定空间
  const addedSpace = await call('POST', '/task-board/op', { op: 'addSpace', name: '日历测试空间' })
  assert(addedSpace.ok === true, '新建目标空间成功')
  const targetSpaceId = addedSpace.space.id
  const spaced = await call('POST', '/task-board/op', {
    op: 'addEvent',
    title: '跨空间任务',
    note: '',
    date: '2026-12-05',
    start: 600,
    end: 660,
    createTask: true,
    spaceId: targetSpaceId,
  })
  assert(spaced.ok === true && spaced.task?.spaceId === targetSpaceId, '建日程时同时建的任务落在指定空间')
  const standalone = await call('POST', '/task-board/op', {
    op: 'addEvent',
    title: '补建任务',
    note: '',
    date: '2026-12-05',
    start: 720,
    end: 780,
  })
  assert(standalone.ok === true, '再建一条未关联日程')
  const viaOp = await call('POST', '/task-board/op', { op: 'eventToTask', id: standalone.event.id, spaceId: targetSpaceId })
  assert(viaOp.ok === true && viaOp.task?.spaceId === targetSpaceId, 'eventToTask 接受指定空间')
  console.log('calendar smoke OK')
} finally {
  for (const dispose of disposers) {
    try {
      dispose()
    } catch {}
  }
  await new Promise(resolve => setTimeout(resolve, 100))
  await rm(home, { recursive: true, force: true })
}
