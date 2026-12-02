// 说明里的图片标记：只认插件自己的 /task-board/image/img_* 地址，纯函数、可单测。
export const NOTE_IMAGE_PREFIX = '/task-board/image/'
const IMAGE_TOKEN = /!\[([^\]]*)\]\((\/task-board\/image\/img_[A-Za-z0-9]+\.(?:png|jpe?g|gif|webp))\)/g

/** 把一段说明拆成文本段和图片段，渲染时按顺序拼回去。 */
export function splitNote(note) {
  const text = typeof note === 'string' ? note : ''
  if (!text) return []
  const parts = []
  let last = 0
  for (const match of text.matchAll(IMAGE_TOKEN)) {
    if (match.index > last) parts.push({ type: 'text', text: text.slice(last, match.index) })
    parts.push({ type: 'image', src: match[2], alt: match[1].trim() })
    last = match.index + match[0].length
  }
  if (last < text.length) parts.push({ type: 'text', text: text.slice(last) })
  return parts
}

/** 说明里用到的图片。 */
export function noteImages(note) {
  return splitNote(note).filter(part => part.type === 'image')
}

/** 卡片列表/搜索用的纯文本预览：图片标记换成 alt（没有就用「图片」）。 */
export function notePreview(note, placeholder = '图片') {
  return splitNote(note)
    .map(part => (part.type === 'image' ? part.alt || placeholder : part.text))
    .join('')
}

/** 把图片标记插到光标处；标记前后各补一个换行，避免和上下文粘成一行。 */
export function insertNoteImage(value, token, start, end) {
  const text = typeof value === 'string' ? value : ''
  const from = Math.max(0, Math.min(Number(start) || 0, text.length))
  const to = Math.max(from, Math.min(Number(end) || from, text.length))
  const left = text.slice(0, from)
  const right = text.slice(to)
  const before = left && !left.endsWith('\n') ? '\n' : ''
  const after = right && !right.startsWith('\n') ? '\n' : ''
  return { value: `${left}${before}${token}${after}${right}`, caret: `${left}${before}${token}`.length }
}

/** 图片文件名 → 说明里的 alt：去掉扩展名和会破坏 Markdown 标记的字符。 */
export function imageAltOf(name) {
  return String(name || '')
    .replace(/\.[^.]+$/, '')
    .replace(/[\[\]()<>!]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 60)
}
