import test from 'node:test'
import assert from 'node:assert/strict'
import { EventEmitter } from 'node:events'
import { mkdtemp, readFile, rm, utimes } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { handleImage } from '../src/host.js'
import {
  IMAGE_MAX_BYTES,
  pruneImages,
  readImage,
  referencedImageNames,
  saveImageBuffer,
  sniffImage,
} from '../src/media.js'

const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52])
const JPEG = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01])
const GIF = Buffer.from('GIF89a\x01\x00\x01\x00\x00\x00\x00', 'binary')
const WEBP = Buffer.concat([Buffer.from('RIFF'), Buffer.from([0x1a, 0, 0, 0]), Buffer.from('WEBPVP8 ')])

async function withRoot(fn) {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-task-board-media-'))
  try {
    return await fn(dir)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

function mockRequest({ url = '/task-board/image', method = 'POST', headers = {}, body = null } = {}) {
  const req = { url, method, headers }
  if (body) {
    req[Symbol.asyncIterator] = async function* () {
      yield body
    }
  }
  return req
}

function mockResponse() {
  const res = new EventEmitter()
  res.statusCode = 0
  res.headers = {}
  res.chunks = []
  res.headersSent = false
  res.setHeader = (name, value) => {
    res.headers[name.toLowerCase()] = value
  }
  res.write = chunk => {
    if (chunk) res.chunks.push(Buffer.from(chunk))
    return true
  }
  res.end = chunk => {
    if (chunk) res.chunks.push(Buffer.from(chunk))
    res.headersSent = true
    res.emit('finish')
    return res
  }
  res.destroy = () => {
    res.destroyed = true
  }
  return res
}

const jsonOf = res => JSON.parse(Buffer.concat(res.chunks).toString('utf8'))

test('sniffImage：按文件头识别四种位图，文本和 SVG 一律拒绝', () => {
  assert.equal(sniffImage(PNG)?.mime, 'image/png')
  assert.equal(sniffImage(JPEG)?.mime, 'image/jpeg')
  assert.equal(sniffImage(GIF)?.mime, 'image/gif')
  assert.equal(sniffImage(WEBP)?.mime, 'image/webp')
  assert.equal(sniffImage(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>')), null)
  assert.equal(sniffImage(Buffer.from('hello world!')), null)
  assert.equal(sniffImage(Buffer.alloc(0)), null)
})

test('saveImageBuffer：写进 images/ 并返回说明里要用的地址', async () => {
  await withRoot(async root => {
    const saved = await saveImageBuffer(root, PNG)
    assert.match(saved.name, /^img_[a-z0-9]+\.png$/)
    assert.equal(saved.url, `/task-board/image/${saved.name}`)
    assert.equal(saved.mime, 'image/png')
    const file = await readFile(join(root, 'images', saved.name))
    assert.deepEqual(file, PNG)
    const read = await readImage(root, saved.name)
    assert.equal(read.mime, 'image/png')
    assert.equal(read.size, PNG.length)
  })
})

test('saveImageBuffer：非图片 415，超过 8 MB 413', async () => {
  await withRoot(async root => {
    await assert.rejects(saveImageBuffer(root, Buffer.from('not an image')), error => error.status === 415)
    const big = Buffer.concat([PNG, Buffer.alloc(IMAGE_MAX_BYTES)])
    await assert.rejects(saveImageBuffer(root, big), error => error.status === 413)
  })
})

test('readImage：非法文件名和不存在都返回 null', async () => {
  await withRoot(async root => {
    assert.equal(await readImage(root, '../../board.json'), null)
    assert.equal(await readImage(root, 'img_missing.png'), null)
  })
})

test('referencedImageNames：只收插件自己的图片地址，忽略外链和重复', () => {
  const note = [
    '看这里 ![截图](/task-board/image/img_abc123.png)',
    '再看 ![第二张](/task-board/image/img_def456.jpg)',
    '外链 ![x](https://example.com/track.png)',
    '再来一次 ![截图](/task-board/image/img_abc123.png)',
  ].join('\n')
  assert.deepEqual(referencedImageNames(note), ['img_abc123.png', 'img_def456.jpg', 'img_abc123.png'])
  assert.deepEqual(referencedImageNames(undefined), [])
})

test('pruneImages：删掉没人引用且够老的图片，保留被引用和新上传的', async () => {
  await withRoot(async root => {
    const kept = await saveImageBuffer(root, PNG)
    const old = await saveImageBuffer(root, PNG)
    const fresh = await saveImageBuffer(root, PNG)
    const oldFile = join(root, 'images', old.name)
    await utimes(oldFile, new Date(0), new Date(0))
    const removed = await pruneImages(root, [`说明 ![k](/task-board/image/${kept.name})`])
    assert.equal(removed, 1)
    assert.ok(await readImage(root, kept.name))
    assert.ok(await readImage(root, fresh.name))
    assert.equal(await readImage(root, old.name), null)
  })
})

test('handleImage：上传 → 读取字节一致，带正确的 content-type', async () => {
  await withRoot(async root => {
    const uploadRes = mockResponse()
    const uploaded = await handleImage(
      root,
      mockRequest({ headers: { 'sec-fetch-site': 'same-origin' }, body: PNG }),
      uploadRes,
      '/image',
    )
    assert.equal(uploaded, true)
    const payload = jsonOf(uploadRes)
    assert.equal(payload.ok, true)
    assert.match(payload.url, /^\/task-board\/image\/img_[a-z0-9]+\.png$/)

    const getRes = mockResponse()
    const finished = new Promise(resolve => getRes.once('finish', resolve))
    const handled = await handleImage(root, mockRequest({ url: payload.url, method: 'GET' }), getRes, payload.url.slice('/task-board'.length))
    assert.equal(handled, true)
    await finished
    assert.equal(getRes.statusCode, 200)
    assert.equal(getRes.headers['content-type'], 'image/png')
    assert.equal(getRes.headers['x-content-type-options'], 'nosniff')
    assert.equal(getRes.headers['cache-control'], 'private, max-age=31536000, immutable')
    assert.deepEqual(Buffer.concat(getRes.chunks), PNG)
  })
})

test('handleImage：HEAD 只回头和头，不流正文', async () => {
  await withRoot(async root => {
    const saved = await saveImageBuffer(root, PNG)
    const headRes = mockResponse()
    const handled = await handleImage(root, mockRequest({ url: saved.url, method: 'HEAD' }), headRes, saved.url.slice('/task-board'.length))
    assert.equal(handled, true)
    assert.equal(headRes.statusCode, 200)
    assert.equal(headRes.headers['content-type'], 'image/png')
    assert.equal(headRes.headers['content-length'], String(PNG.length))
    assert.equal(headRes.headers['cache-control'], 'private, max-age=31536000, immutable')
    assert.deepEqual(headRes.chunks, [])
  })
})

test('handleImage：跨站上传被拒，非图片 415，超限 413', async () => {
  await withRoot(async root => {
    const crossSite = mockResponse()
    assert.equal(
      await handleImage(root, mockRequest({ headers: { 'sec-fetch-site': 'cross-site' }, body: PNG }), crossSite, '/image'),
      true,
    )
    assert.equal(jsonOf(crossSite).error, '拒绝跨站请求')

    await assert.rejects(
      handleImage(root, mockRequest({ body: Buffer.from('plain text body') }), mockResponse(), '/image'),
      error => error.status === 415,
    )
    const oversized = Buffer.concat([PNG, Buffer.alloc(IMAGE_MAX_BYTES)])
    await assert.rejects(
      handleImage(root, mockRequest({ body: oversized }), mockResponse(), '/image'),
      error => error.status === 413,
    )
  })
})

test('handleImage：不认识的路径交还给路由', async () => {
  await withRoot(async root => {
    assert.equal(await handleImage(root, mockRequest({ url: '/task-board/state', method: 'GET' }), mockResponse(), '/state'), false)
    const missingRes = mockResponse()
    assert.equal(
      await handleImage(root, mockRequest({ url: '/task-board/image/missing.png', method: 'GET' }), missingRes, '/image/missing.png'),
      true,
    )
    assert.equal(missingRes.statusCode, 404)
    assert.equal(jsonOf(missingRes).error, '图片不存在')
  })
})
