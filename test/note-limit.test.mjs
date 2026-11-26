import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Board, NOTE_MAX, noteOverflow } from '../src/board.js'

async function withBoard(fn) {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-task-board-note-'))
  try {
    const board = await new Board(dir).load()
    return await fn(board, dir)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

test('noteOverflow：上限内放行，超限给出可读报错', () => {
  assert.equal(noteOverflow(undefined), null)
  assert.equal(noteOverflow(''), null)
  assert.equal(noteOverflow('x'.repeat(NOTE_MAX)), null)
  const message = noteOverflow('x'.repeat(NOTE_MAX + 120))
  assert.match(message, new RegExp(String(NOTE_MAX)))
  assert.match(message, /20120/)
})

test('NOTE_MAX：比旧的 4000 字上限明显更宽松', () => {
  assert.ok(NOTE_MAX >= 20000)
})

test('备注：上限内的长备注原样存下，不被截断', async () => {
  await withBoard(async board => {
    const note = '第'.repeat(9000) // 9000 字，旧上限 4000 会截掉一半以上
    const task = board.add({ title: 'long note', note })
    assert.equal(task.note.length, 9000)
    board.update(task.id, { note: `${note}尾巴` })
    assert.equal(board.find(task.id).note.length, 9002)
  })
})

test('备注：绕过 host 直接写入超长内容时按上限截断（防脏数据）', async () => {
  await withBoard(async board => {
    const task = board.add({ title: 'overflow', note: 'x'.repeat(NOTE_MAX + 50) })
    assert.equal(task.note.length, NOTE_MAX)
  })
})
