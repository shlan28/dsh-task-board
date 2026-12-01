import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Board } from '../src/board.js'

// 详情抽屉里的「状态」分段按钮走的就是 board.move，这里锁住它依赖的列语义。
async function withBoard(fn) {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-task-board-move-'))
  try {
    const board = await new Board(dir).load()
    return await fn(board, dir)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

test('手动把卡片切到任意一列', async () => {
  await withBoard(async board => {
    const task = board.add({ title: '手动改状态', column: 'todo' })
    for (const column of ['doing', 'review', 'done']) {
      assert.equal(board.move(task.id, column).column, column)
    }
  })
})

test('进「已完成」补进度和完成时间，退回待办清干净', async () => {
  await withBoard(async board => {
    const task = board.add({ title: '手动改状态', column: 'review' })
    board.move(task.id, 'done')
    const done = board.find(task.id)
    assert.equal(done.progress, 100)
    assert.ok(done.finishedAt > 0)

    board.move(task.id, 'todo')
    const todo = board.find(task.id)
    assert.equal(todo.progress, 0)
    assert.equal(todo.finishedAt, null)
  })
})

test('未知列和未知卡片都不改数据', async () => {
  await withBoard(async board => {
    const task = board.add({ title: '手动改状态', column: 'todo' })
    assert.equal(board.move(task.id, 'archived'), null)
    assert.equal(board.move('t_missing', 'doing'), null)
    assert.equal(board.find(task.id).column, 'todo')
  })
})
