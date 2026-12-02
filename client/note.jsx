// 说明的图文编辑与只读渲染：插入图片（按钮 / 粘贴 / 拖放）并把标记渲染回图片。
import React from 'react'
import { IconImage } from './icons.jsx'
import { imageAltOf, insertNoteImage, noteImages, splitNote } from './note.js'
import { IMAGE_MAX_BYTES, notify, uploadImage } from './store.js'

const ACCEPT = 'image/png,image/jpeg,image/gif,image/webp'

const isImageFile = file => Boolean(file) && (file.type === '' || /^image\//i.test(file.type))

function filesOf(dataTransfer) {
  if (!dataTransfer) return []
  const files = Array.from(dataTransfer.files || [])
  if (files.length) return files
  return Array.from(dataTransfer.items || [])
    .filter(item => item.kind === 'file')
    .map(item => item.getAsFile())
    .filter(Boolean)
}

/** 拖拽经过时浏览器可能还没暴露文件，类型里有 Files 就当作可接收。 */
function isFileDrag(dataTransfer) {
  if (!dataTransfer) return false
  if (Array.from(dataTransfer.types || []).includes('Files')) return true
  return filesOf(dataTransfer).length > 0
}

/** 只读渲染：文本保留 pre-wrap，图片按块显示，点开看原图。 */
export function NoteBody({ text, t, className = '' }) {
  const parts = React.useMemo(() => splitNote(text), [text])
  if (!parts.length) return null
  return React.createElement(
    'div',
    { className: `tb-prose ${className}`.trim() },
    parts.map((part, index) =>
      part.type === 'image'
        ? React.createElement(
            'a',
            {
              key: index,
              className: 'tb-note-figure',
              href: part.src,
              target: '_blank',
              rel: 'noreferrer',
              title: part.alt || t('Image'),
            },
            React.createElement('img', {
              src: part.src,
              alt: part.alt || '',
              loading: 'lazy',
              decoding: 'async',
            }),
          )
        : React.createElement('span', { key: index }, part.text),
    ),
  )
}

/**
 * 说明编辑器：文本域 +「插入图片」+ 粘贴/拖放。
 * value/onChange 与普通受控 textarea 一致，宿主自己决定保存方式。
 */
export function NoteField({ value, onChange, t, rows = 6, maxLength = 20000, autoFocus = false, placeholder, ariaLabel }) {
  const areaRef = React.useRef(null)
  const fileRef = React.useRef(null)
  const valueRef = React.useRef(value)
  valueRef.current = value
  const [uploading, setUploading] = React.useState(0)
  const [dragging, setDragging] = React.useState(false)

  const insertTokens = tokens => {
    if (!tokens.length) return false
    const area = areaRef.current
    const start = area?.selectionStart ?? valueRef.current.length
    const end = area?.selectionEnd ?? start
    const next = insertNoteImage(valueRef.current, tokens.join('\n'), start, end)
    if (next.value.length > maxLength) {
      notify(t('The description is too long to add an image.'), { error: true })
      return false
    }
    onChange(next.value)
    valueRef.current = next.value
    requestAnimationFrame(() => {
      area?.focus()
      area?.setSelectionRange(next.caret, next.caret)
    })
    return true
  }

  const uploadFiles = async fileList => {
    const files = Array.from(fileList || [])
    if (!files.length) return
    const images = files.filter(isImageFile)
    if (!images.length) {
      notify(t('Images must be PNG, JPEG, GIF or WebP.'), { error: true })
      return
    }
    setUploading(count => count + 1)
    try {
      const tokens = []
      for (const file of images) {
        if (file.size > IMAGE_MAX_BYTES) {
          notify(t('Images must be 8 MB or smaller.'), { error: true })
          continue
        }
        const saved = await uploadImage(file)
        tokens.push(`![${imageAltOf(file.name) || t('Image')}](${saved.url})`)
      }
      if (insertTokens(tokens)) notify(t('Image inserted'))
    } catch (error) {
      notify(error?.message || t('Image upload failed'), { error: true })
    } finally {
      setUploading(count => Math.max(0, count - 1))
    }
  }

  const onPaste = event => {
    const images = filesOf(event.clipboardData).filter(isImageFile)
    if (!images.length) return
    event.preventDefault()
    void uploadFiles(images)
  }

  const onDrop = event => {
    if (!isFileDrag(event.dataTransfer)) return
    event.preventDefault()
    setDragging(false)
    void uploadFiles(filesOf(event.dataTransfer))
  }

  const images = noteImages(value)

  return React.createElement(
    'div',
    {
      className: `tb-note-editor${dragging ? ' is-dragging' : ''}`,
      onDragOver: event => {
        if (!isFileDrag(event.dataTransfer)) return
        event.preventDefault()
        event.dataTransfer.dropEffect = 'copy'
        setDragging(true)
      },
      onDragLeave: event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setDragging(false)
      },
      onDrop,
    },
    React.createElement(
      'div',
      { className: 'tb-note-tools' },
      React.createElement(
        'button',
        {
          type: 'button',
          className: 'tb-btn',
          disabled: uploading > 0,
          onClick: () => fileRef.current?.click(),
        },
        React.createElement(IconImage, { size: 13 }),
        uploading > 0 ? t('Uploading image…') : t('Insert image'),
      ),
      React.createElement('span', { className: 'tb-hint' }, t('Paste or drop an image here.')),
      React.createElement('input', {
        ref: fileRef,
        type: 'file',
        accept: ACCEPT,
        multiple: true,
        style: { display: 'none' },
        onChange: event => {
          const files = Array.from(event.target.files || [])
          event.target.value = ''
          void uploadFiles(files)
        },
      }),
    ),
    React.createElement('textarea', {
      ref: areaRef,
      rows,
      value,
      maxLength,
      autoFocus,
      'aria-label': ariaLabel || t('Description'),
      placeholder,
      onChange: event => onChange(event.target.value),
      onPaste,
    }),
    images.length
      ? React.createElement(
          'div',
          { className: 'tb-note-thumbs' },
          images.map((image, index) =>
            React.createElement(
              'a',
              { key: index, href: image.src, target: '_blank', rel: 'noreferrer', title: image.alt || t('Image') },
              React.createElement('img', { src: image.src, alt: image.alt || '', loading: 'lazy' }),
            ),
          ),
        )
      : null,
  )
}
