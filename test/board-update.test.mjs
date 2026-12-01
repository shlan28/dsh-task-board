import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Board } from '../src/board.js'

// 详情抽屉里的「改标题 / 改说明」都只发局部 patch 走 board.update，
// 这里锁住 Host 侧这些语义，避免 UI 依赖的行为被悄悄改掉。
async function withBoard(fn) {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-task-board-update-'))
  try {
    const board = await new Board(dir).load()
    return await fn(board, dir)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

test('标题：改名生效，首尾空白被裁掉', async () => {
  await withBoard(async board => {
    const task = board.add({ title: '旧标题' })
    assert.equal(board.update(task.id, { title: '  新标题  ' }).title, '新标题')
    assert.equal(board.find(task.id).title, '新标题')
  })
})

test('标题：空白标题保留旧值（前端已禁存，Host 兜底）', async () => {
  await withBoard(async board => {
    const task = board.add({ title: '保留我' })
    board.update(task.id, { title: '   ' })
    assert.equal(board.find(task.id).title, '保留我')
  })
})

test('标题：超过 200 字截到 200', async () => {
  await withBoard(async board => {
    const task = board.add({ title: '短' })
    board.update(task.id, { title: '长'.repeat(250) })
    assert.equal(board.find(task.id).title.length, 200)
  })
})

test('说明：空字符串可以清空，补写覆盖旧说明', async () => {
  await withBoard(async board => {
    const task = board.add({ title: '改说明', note: '旧说明' })
    board.update(task.id, { note: '' })
    assert.equal(board.find(task.id).note, '')
    board.update(task.id, { note: '新说明' })
    assert.equal(board.find(task.id).note, '新说明')
  })
})

test('局部 patch：改标题不影响说明，改说明不影响标题', async () => {
  await withBoard(async board => {
    const task = board.add({ title: '标题 A', note: '说明 A' })
    board.update(task.id, { title: '标题 B' })
    assert.equal(board.find(task.id).note, '说明 A')
    board.update(task.id, { note: '说明 B' })
    assert.equal(board.find(task.id).title, '标题 B')
  })
})

test('未知卡片 update 返回 null，不改任何数据', async () => {
  await withBoard(async board => {
    const task = board.add({ title: '唯一' })
    assert.equal(board.update('t_missing', { title: 'x', note: 'y' }), null)
    assert.equal(board.find(task.id).title, '唯一')
  })
})
