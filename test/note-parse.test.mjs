import test from 'node:test'
import assert from 'node:assert/strict'
import { imageAltOf, insertNoteImage, noteImages, notePreview, splitNote } from '../client/note.js'

const URL = '/task-board/image/img_abc123.png'

test('splitNote：文本和图片按顺序切段', () => {
  const parts = splitNote(`第一步\n![截图](${URL})\n第二步`)
  assert.deepEqual(parts, [
    { type: 'text', text: '第一步\n' },
    { type: 'image', src: URL, alt: '截图' },
    { type: 'text', text: '\n第二步' },
  ])
  assert.deepEqual(splitNote(''), [])
  assert.deepEqual(splitNote(undefined), [])
})

test('splitNote：外链图片、损坏的标记保持纯文本', () => {
  assert.deepEqual(splitNote('![x](https://example.com/a.png)'), [
    { type: 'text', text: '![x](https://example.com/a.png)' },
  ])
  assert.deepEqual(splitNote('![x](/task-board/image/../board.json)'), [
    { type: 'text', text: '![x](/task-board/image/../board.json)' },
  ])
})

test('noteImages：只返回图片段', () => {
  const images = noteImages(`a ![one](${URL}) b ![two](/task-board/image/img_def456.jpg)`)
  assert.deepEqual(images.map(image => image.alt), ['one', 'two'])
})

test('notePreview：图片标记换成 alt，没有 alt 用占位词', () => {
  assert.equal(notePreview(`看 ![截图](${URL}) 完`), '看 截图 完')
  assert.equal(notePreview(`![](/task-board/image/img_abc123.png)`), '图片')
  assert.equal(notePreview(`![](/task-board/image/img_abc123.png)`, 'Image'), 'Image')
  assert.equal(notePreview('纯文本'), '纯文本')
})

test('insertNoteImage：插到光标处，前后补换行，光标落在标记后', () => {
  const result = insertNoteImage('ab', `![截图](${URL})`, 1, 1)
  assert.equal(result.value, `a\n![截图](${URL})\nb`)
  assert.equal(result.value.slice(0, result.caret), `a\n![截图](${URL})`)
})

test('insertNoteImage：末尾插入不补多余换行，选区被替换', () => {
  assert.equal(insertNoteImage('', `![x](${URL})`, 0, 0).value, `![x](${URL})`)
  assert.equal(insertNoteImage('保留', `![x](${URL})`, 0, 2).value, `![x](${URL})`)
  assert.equal(insertNoteImage('a\n', `![x](${URL})`, 2, 2).value, `a\n![x](${URL})`)
})

test('imageAltOf：去掉扩展名、破坏标记的字符、压缩空白、限长', () => {
  assert.equal(imageAltOf('屏幕 截图.PNG'), '屏幕 截图')
  assert.equal(imageAltOf('[draft](1).png'), 'draft 1')
  assert.equal(imageAltOf(''), '')
  assert.equal(imageAltOf('x'.repeat(100)).length, 60)
})
