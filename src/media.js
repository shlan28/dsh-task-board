// 卡片说明里的图片：落盘到 $DSH_HOME/task-board/images/，由 /task-board/image/* 读回。
// 说明文本里只存 `![alt](/task-board/image/<name>)`，二进制不进 board.json。
import { randomBytes } from 'node:crypto'
import { mkdir, readdir, stat, unlink, writeFile } from 'node:fs/promises'
import { extname, join } from 'node:path'

export const IMAGE_MAX_BYTES = 8 * 1024 * 1024
export const IMAGE_URL_PREFIX = '/task-board/image/'
/** 只认插件自己生成的图片文件名，挡掉目录穿越和其他路径。 */
export const IMAGE_NAME_PATTERN = /^img_[a-z0-9]+\.(?:png|jpe?g|gif|webp)$/

const IMAGE_DIR = 'images'
const MIME_BY_EXT = { png: 'image/png', jpg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp' }
// 只匹配插件自己的图片地址；外链保持纯文本，不做跟踪像素也不引入注入面。
const REFERENCE_PATTERN = /!\[[^\]]*\]\(\/task-board\/image\/(img_[A-Za-z0-9]+\.(?:png|jpe?g|gif|webp))\)/g
const ORPHAN_MIN_AGE_MS = 10 * 60 * 1000

function fail(message, status = 400) {
  return Object.assign(new Error(message), { status })
}

/** 按文件头判断图片类型；不信任请求里的 MIME。只放浏览器能直接渲染的位图，不收 SVG。 */
export function sniffImage(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) return null
  if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) {
    return { ext: 'png', mime: 'image/png' }
  }
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { ext: 'jpg', mime: 'image/jpeg' }
  }
  const head = buffer.toString('ascii', 0, 12)
  if (head.startsWith('GIF87a') || head.startsWith('GIF89a')) return { ext: 'gif', mime: 'image/gif' }
  if (head.startsWith('RIFF') && buffer.toString('ascii', 8, 12) === 'WEBP') {
    return { ext: 'webp', mime: 'image/webp' }
  }
  return null
}

/** 保存一张图片，返回说明里要用的 URL 与文件信息。 */
export async function saveImageBuffer(root, buffer, { now = Date.now() } = {}) {
  if (!buffer?.length) throw fail('图片是空的')
  if (buffer.length > IMAGE_MAX_BYTES) {
    throw fail(`图片最大 ${Math.round(IMAGE_MAX_BYTES / 1024 / 1024)} MB`, 413)
  }
  const kind = sniffImage(buffer)
  if (!kind) throw fail('只支持 PNG / JPEG / GIF / WebP 图片', 415)
  const name = `img_${now.toString(36)}${randomBytes(5).toString('hex')}.${kind.ext}`
  const dir = join(root, IMAGE_DIR)
  await mkdir(dir, { recursive: true })
  await writeFile(join(dir, name), buffer, { mode: 0o600 })
  return { name, url: IMAGE_URL_PREFIX + name, mime: kind.mime, bytes: buffer.length }
}

/** 按文件名找图片；名字不合法或文件不存在时返回 null。 */
export async function readImage(root, name) {
  if (!IMAGE_NAME_PATTERN.test(name)) return null
  const file = join(root, IMAGE_DIR, name)
  let info
  try {
    info = await stat(file)
  } catch {
    return null
  }
  if (!info.isFile()) return null
  const mime = MIME_BY_EXT[extname(name).slice(1).toLowerCase()]
  if (!mime) return null
  return { file, size: info.size, mime }
}

/** 一段说明里引用到的图片文件名。 */
export function referencedImageNames(note) {
  if (typeof note !== 'string' || !note) return []
  return [...note.matchAll(REFERENCE_PATTERN)].map(match => match[1])
}

/**
 * 清理不再被任何说明引用的图片。只删「老」文件：刚上传、说明还没保存的图片
 * 在 minAgeMs 内不会被误删。
 */
export async function pruneImages(root, notes, { now = Date.now(), minAgeMs = ORPHAN_MIN_AGE_MS } = {}) {
  const dir = join(root, IMAGE_DIR)
  let entries
  try {
    entries = await readdir(dir)
  } catch {
    return 0
  }
  const referenced = new Set()
  for (const note of Array.isArray(notes) ? notes : []) {
    for (const name of referencedImageNames(note)) referenced.add(name)
  }
  let removed = 0
  for (const name of entries) {
    if (!IMAGE_NAME_PATTERN.test(name) || referenced.has(name)) continue
    try {
      const info = await stat(join(dir, name))
      if (!info.isFile() || now - info.mtimeMs < minAgeMs) continue
      await unlink(join(dir, name))
      removed += 1
    } catch {
      // 并发删除或读不到就算了，下次删卡再清
    }
  }
  return removed
}
