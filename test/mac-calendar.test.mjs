import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Board } from '../src/board.js'
import { wallMinuteToInstant } from '../src/calendar.js'
import { createCalendarTransfer } from '../src/mac-calendar.js'

const from = '2026-12-03'
const info = { from, to: from, ids: ['one'] }
const date = { date: from, start: 60, end: 120 }
const calendars = [
  { id: 'one', name: '工作', writable: true },
  { id: 'two', name: '工作', writable: false },
]
const events = [
  { calendarId: 'one', id: 'id-a', title: '同名', note: '', start: wallMinuteToInstant(from, 60), end: wallMinuteToInstant(from, 120) },
  { calendarId: 'one', id: 'id-b', title: '同名', note: '', start: wallMinuteToInstant(from, 60), end: wallMinuteToInstant(from, 120) },
  { calendarId: 'one', id: 'id-c', title: '全天', allDay: true },
]

async function withBoard(fn) {
  const path = await mkdtemp(join(tmpdir(), 'dsh-mac-calendar-'))
  const board = await new Board(path).load()
  try {
    await fn(board)
  } finally {
    await board.flushNow()
    await rm(path, { force: true, recursive: true })
  }
}

test('导入按来源和实例查重，全天跳过，旧预览不能再次确认', async () => withBoard(async board => {
  const transfer = createCalendarTransfer(board, async action => action === 'list' ? { calendars } : { events })
  const input = { ...info, mode: 'import' }
  const preview = await transfer.preview(input)
  assert.equal(preview.count, 2)
  assert.equal(preview.skipped[0].reason, 'All-day event skipped')
  const first = await transfer.confirm({ ...input, token: preview.token })
  assert.equal(first.added, 2)
  await assert.rejects(transfer.confirm({ ...input, token: preview.token }), /preview changed/)
  assert.equal((await transfer.preview(input)).count, 0)
  assert.equal(board.events.length, 2)
}))

test('导出报告可能重复和逐条失败，可重试并可重建被删除的目标', async () => withBoard(async board => {
  board.addEvent({ ...date, title: '同名' })
  board.addEvent({ ...date, title: '另一个' })
  let reachable = []
  const transfer = createCalendarTransfer(board, async (action, payload) => {
    if (action === 'list') return { calendars }
    if (action === 'read') return { events, existing: payload.existing.filter(id => reachable.includes(id)) }
    reachable = ['saved']
    return { results: [{ id: payload.entries[0].id, eventId: 'saved' }, { id: payload.entries[1].id, error: 'failed' }] }
  })
  const input = { ...info, mode: 'export' }
  const preview = await transfer.preview(input)
  assert.equal(preview.warnings[0].reason, 'Possible duplicate in target calendar')
  const result = await transfer.confirm({ ...input, token: preview.token })
  assert.equal(result.added, 1)
  assert.equal(result.failed.length, 1)
  assert.equal((await transfer.preview(input)).skipped[0].reason, 'Already exported')
  reachable = []
  assert.equal((await transfer.preview(input)).warnings[0].reason, 'Previous calendar event is missing')
}))

test('无权限、空清单、只读、超限都有结果', async () => withBoard(async board => {
  const input = { ...info, mode: 'export' }
  const denied = createCalendarTransfer(board, async () => { throw new Error('Calendar access denied') })
  await assert.rejects(denied.list(), /denied/)
  const empty = createCalendarTransfer(board, async () => ({ calendars: [] }))
  assert.deepEqual(await empty.list(), { calendars: [] })
  await assert.rejects(empty.preview(input), /unavailable/)
  const transfer = createCalendarTransfer(board, async () => ({ calendars }))
  await assert.rejects(transfer.preview({ ...input, ids: ['two'] }), /No writable/)
  await assert.rejects(transfer.preview({ ...input, to: '2028-01-01' }), /366 days/)
  for (let n = 0; n < 1001; n++) board.addEvent({ ...date, title: '日程' })
  await assert.rejects(transfer.preview(input), /limit exceeded/)
}))

test('HTTP 入口拒绝跨站、错误方法和缺少 JSON 类型的请求', async () => {
  const { apply } = await import('../src/host.js')
  const directory = await mkdtemp(join(tmpdir(), 'dsh-mac-calendar-http-'))
  const previous = process.env.DSH_HOME
  process.env.DSH_HOME = directory
  const disposers = []
  let handler
  try {
    apply({
      logger: { warn() {} },
      get: name => name === 'connection' ? { requestRejection: () => 0 } : null,
      effect(fn) { const dispose = fn(); if (dispose) disposers.push(dispose) },
      on: () => () => {},
      webServer: { register(spec) { handler = spec.handler; return () => {} } },
      systemPrompt: { section: () => () => {} },
    })
    async function request(method, headers) {
      return new Promise((resolve, reject) => {
        const req = {
          method, headers, url: '/task-board/op',
          async *[Symbol.asyncIterator]() { yield Buffer.from('{"op":"macCalendarPreview"}') },
        }
        const res = {
          statusCode: 200,
          setHeader() {},
          end(text) { resolve({ status: this.statusCode, type: typeof text, body: JSON.parse(text) }) },
        }
        Promise.resolve(handler(req, res)).catch(reject)
      })
    }
    const crossSite = await request('POST', { 'sec-fetch-site': 'cross-site', 'content-type': 'application/json' })
    assert.equal(crossSite.status, 403)
    assert.equal(crossSite.body.error, '拒绝跨站请求')
    assert.equal((await request('POST', { 'content-type': 'text/plain' })).status, 403)
    assert.equal((await request('GET', {})).status, 404)
    const invalid = await request('POST', { 'content-type': 'application/json' })
    assert.deepEqual(invalid.body, { ok: false, error: 'Choose a range of up to 366 days' })
  } finally {
    for (const dispose of disposers.reverse()) await dispose()
    if (previous === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = previous
    await rm(directory, { force: true, recursive: true })
  }
})

test('权限检查和明确授权使用不同的助手操作', async () => withBoard(async board => {
  const calls = []
  const transfer = createCalendarTransfer(board, async action => {
    calls.push(action)
    if (action === 'list') throw new Error('Calendar permission needed')
    return { authorized: true }
  })
  await assert.rejects(transfer.list(), /permission needed/)
  assert.deepEqual(calls, ['list'])
  assert.deepEqual(await transfer.authorize(), { authorized: true })
  assert.deepEqual(calls, ['list', 'authorize'])
}))

test('助手使用私有请求目录，批量异常退出后保留已回传结果', async () => {
  const { createMacBridge } = await import('../src/mac-calendar.js')
  const { access, mkdir, readFile, stat, writeFile } = await import('node:fs/promises')
  const root = await mkdtemp(join(tmpdir(), 'dsh-calendar-bundle-test-'))
  const bundle = join(root, 'Calendar.app')
  const bin = join(bundle, 'Contents', 'MacOS')
  let requestDir
  try {
    const absent = createMacBridge({ bundle, platform: 'darwin' })
    await assert.rejects(absent('list'), /assistant is missing/)
    await mkdir(bin, { recursive: true })
    await writeFile(join(bin, 'task-board-calendar'), '')
    const bridge = createMacBridge({
      bundle, platform: 'darwin',
      async launch(command, args) {
        assert.equal(command, '/usr/bin/open')
        assert.deepEqual(args.slice(0, 5), ['-n', '-W', '-a', bundle, '--args'])
        requestDir = args[5]
        assert.equal((await stat(requestDir)).mode & 0o777, 0o700)
        const request = join(requestDir, 'request.json')
        assert.equal((await stat(request)).mode & 0o777, 0o600)
        assert.deepEqual(JSON.parse(await readFile(request, 'utf8')), { ids: ['one'], action: 'create' })
        await writeFile(join(requestDir, 'response.json'), '{"batch":true}\n{"id":"first","eventId":"saved"}\n{"id":')
        throw Object.assign(new Error('exited'), { killed: true })
      },
    })
    assert.deepEqual(await bridge('create', { ids: ['one'] }), { results: [{ id: 'first', eventId: 'saved' }] })
    await assert.rejects(access(requestDir), { code: 'ENOENT' })
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})
