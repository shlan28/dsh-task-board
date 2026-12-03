// 任务看板主面板：页头、四列看板、卡片、新建与详情。
import React from 'react'
import { formatDateTime, formatRelative, getClientContext, localeId, useT } from './i18n.js'
import { doneInRange } from './done-range.js'
import { CalendarPanel, CalendarFilterDialog, EventDialog, EventTaskDialog, MacCalendarDialog, calendarSourceKey } from './calendar.jsx'
import { addDays, eventOnDay, formatWeekRange, todayKey, weekDays } from './week.js'
import {
  IconAgent,
  IconChat,
  IconCheck,
  IconChevron,
  IconChevronLeft,
  IconClock,
  IconExternal,
  IconFilter,
  IconFolder,
  IconLayers,
  IconPencil,
  IconPlay,
  IconPlus,
  IconRefresh,
  IconSearch,
  IconSpark,
  IconSparkleAvatar,
  IconStop,
  IconTransfer,
  IconTrash,
  IconX,
} from './icons.jsx'
import css from './styles.css'
import { CodexAgentDialog } from './agent.jsx'
import {
  actions,
  closeDetail,
  closeDialog,
  DEFAULT_SPACE_ID,
  notify,
  openAddDialog,
  openAgentDialog,
  openNewEventDialog,
  openDetail,
  openRemoveSpaceDialog,
  openSpaceDialog,
  refresh,
  selectSpace,
  setDoneRange,
  setFilter,
  setQuery,
  setCalendarFilter,
  setState,
  setView,
  useBoardState,
} from './store.js'
import { IconButton, Modal, ProgressDots, StatusPill, Toast } from './ui.jsx'
import { notePreview } from './note.js'
import { NoteBody, NoteField } from './note.jsx'

const COLUMN_META = {
  todo: { key: 'Todo', accent: '#8ea6f4' },
  doing: { key: 'In progress', accent: '#f0b07c' },
  review: { key: 'In review', accent: '#ef93b7' },
  done: { key: 'Done', accent: '#74cbaa' },
}

const FILTERS = [
  { id: 'all', key: 'All' },
  { id: 'active', key: 'Active' },
  { id: 'review', key: 'To review' },
]

const DONE_FILTERS = [
  { id: 'today', key: 'Today' },
  { id: '7d', key: 'Last 7 days' },
  { id: '30d', key: 'Last 30 days' },
  { id: 'all', key: 'All' },
]

const WEEKDAYS = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU']
const WEEKDAY_LABEL = { MO: 'Mon', TU: 'Tue', WE: 'Wed', TH: 'Thu', FR: 'Fri', SA: 'Sat', SU: 'Sun' }
const FREQUENCIES = [
  { id: 'hourly', key: 'Hourly' },
  { id: 'daily', key: 'Daily' },
  { id: 'weekly', key: 'Weekly' },
]
const HOUR_MINUTES = ['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55']

function browserTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || ''
  } catch {
    return ''
  }
}

function todayWeekday() {
  const day = new Date().getDay()
  return ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'][day] || 'MO'
}

function snapMinute(time) {
  const minute = Number(String(time || '09:00').slice(3, 5)) || 0
  return String((Math.round(minute / 5) * 5) % 60).padStart(2, '0')
}

/** 规则的中文/英文短说明，卡片和详情共用。 */
function automationLabel(automation, t) {
  if (!automation) return ''
  const time = automation.time || '09:00'
  if (automation.frequency === 'hourly') return t('Every hour at :{minute}', { minute: time.slice(3, 5) })
  if (automation.frequency === 'weekly') {
    const days = automation.weekdays?.length ? automation.weekdays : ['MO']
    return t('Weekly on {days} at {time}', { days: days.map(day => t(WEEKDAY_LABEL[day])).join(' '), time })
  }
  if (automation.frequency === 'daily') return t('Daily at {time}', { time })
  return automation.rrule ? t('Custom schedule') : t('Scheduled')
}

function automationPayload(value) {
  return {
    frequency: value.frequency,
    time: value.time,
    weekdays: value.frequency === 'weekly' ? value.weekdays : [],
    timeZone: browserTimeZone(),
  }
}

function defaultAutomation() {
  return { frequency: 'daily', time: '09:00', weekdays: [todayWeekday()] }
}

function baseName(value) {
  const text = String(value || '').replace(/[\\/]+$/, '')
  const parts = text.split(/[\\/]/)
  return parts[parts.length - 1] || text
}

/** 工作区展示名：标题优先，其次用路径最后一段。 */
function workspaceLabel(workspace) {
  if (!workspace) return ''
  return workspace.title || baseName(workspace.path)
}

/** 卡片 chips 里的工作区名：用卡片保存的工作区标题/路径，不能拿卡片标题顶替。 */
function taskWorkspaceLabel(task) {
  if (!task) return ''
  return task.workspaceTitle || baseName(task.workspacePath)
}

/** 空间展示名：默认空间没有存名字，按界面语言显示。 */
function spaceName(space, t) {
  if (!space || space.id === DEFAULT_SPACE_ID) return t('Default space')
  return space.name || t('Default space')
}

/** 页头的空间下拉：当前空间、各空间卡片数、新建与删除入口。 */
function SpaceMenu({ t, spaces, activeSpaceId, counts }) {
  const [open, setOpen] = React.useState(false)
  const ref = React.useRef(null)
  React.useEffect(() => {
    if (!open) return undefined
    const onPointerDown = event => {
      if (ref.current?.contains(event.target)) return
      setOpen(false)
    }
    const onKeyDown = event => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const list = spaces.length ? spaces : [{ id: DEFAULT_SPACE_ID, name: '', order: 0 }]
  const active = list.find(space => space.id === activeSpaceId) || list[0]
  const countOf = space => Number(counts?.[space.id]) || 0
  const pick = space => {
    setOpen(false)
    if (space.id !== active.id) selectSpace(space.id)
  }

  return React.createElement(
    'div',
    { className: 'tb-space', ref },
    React.createElement(
      'button',
      {
        type: 'button',
        className: `tb-space-btn ${open ? 'is-open' : ''}`,
        title: t('Switch space'),
        'aria-haspopup': 'menu',
        'aria-expanded': open,
        onClick: () => setOpen(value => !value),
      },
      React.createElement(IconLayers, { size: 15 }),
      React.createElement('span', { className: 'tb-space-name' }, spaceName(active, t)),
      React.createElement('span', { className: 'tb-space-count' }, countOf(active)),
      React.createElement(IconChevron, { size: 13, className: 'tb-space-caret' }),
    ),
    open
      ? React.createElement(
          'div',
          { className: 'tb-space-menu', role: 'menu', 'aria-label': t('Spaces') },
          list.map(space =>
            React.createElement(
              'div',
              {
                key: space.id,
                role: 'menuitemradio',
                'aria-checked': space.id === active.id,
                tabIndex: 0,
                className: `tb-space-item ${space.id === active.id ? 'is-on' : ''}`,
                onClick: () => pick(space),
                onKeyDown: event => {
                  if (event.target !== event.currentTarget) return
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    pick(space)
                  }
                },
              },
              React.createElement('span', { className: 'tb-space-item-name' }, spaceName(space, t)),
              React.createElement('span', { className: 'tb-space-item-count' }, countOf(space)),
              space.id === DEFAULT_SPACE_ID
                ? null
                : React.createElement(
                    'button',
                    {
                      type: 'button',
                      className: 'tb-space-del',
                      title: t('Delete space'),
                      'aria-label': t('Delete space'),
                      onClick: event => {
                        event.stopPropagation()
                        setOpen(false)
                        openRemoveSpaceDialog(space.id)
                      },
                    },
                    React.createElement(IconTrash, { size: 13 }),
                  ),
            ),
          ),
          React.createElement('div', { className: 'tb-space-sep' }),
          React.createElement(
            'button',
            {
              type: 'button',
              className: 'tb-space-new',
              onClick: () => {
                setOpen(false)
                openSpaceDialog()
              },
            },
            React.createElement(IconPlus, { size: 14 }),
            t('New space'),
          ),
        )
      : null,
  )
}

function SpaceDialog({ t }) {
  const [name, setName] = React.useState('')
  const [busy, setBusy] = React.useState(false)
  const inputRef = React.useRef(null)
  React.useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const submit = async event => {
    event.preventDefault()
    const value = name.trim()
    if (!value || busy) return
    setBusy(true)
    const result = await actions.addSpace(value)
    setBusy(false)
    if (result) {
      closeDialog()
      notify(t('Space created'))
    }
  }

  return React.createElement(
    'form',
    { className: 'tb-form', onSubmit: submit },
    React.createElement(
      'label',
      { className: 'tb-field' },
      React.createElement('span', null, t('Space name')),
      React.createElement('input', {
        ref: inputRef,
        value: name,
        required: true,
        maxLength: 60,
        placeholder: t('e.g. Work'),
        onChange: event => setName(event.target.value),
      }),
    ),
    React.createElement('p', { className: 'tb-hint' }, t('Cards in different spaces stay separate.')),
    React.createElement(
      'div',
      { className: 'tb-dialog-foot' },
      React.createElement('button', { type: 'button', className: 'tb-btn', onClick: closeDialog }, t('Cancel')),
      React.createElement('span', { className: 'tb-spacer' }),
      React.createElement(
        'button',
        { type: 'submit', className: 'tb-btn is-primary', disabled: busy || !name.trim() },
        t('Create space'),
      ),
    ),
  )
}

function RemoveSpaceDialog({ t, space, count }) {
  const [busy, setBusy] = React.useState(false)
  const remove = async () => {
    if (busy) return
    setBusy(true)
    const result = await actions.removeSpace(space.id)
    setBusy(false)
    if (result) {
      closeDialog()
      notify(t('Space deleted'))
    }
  }
  return React.createElement(
    Modal,
    {
      title: t('Delete space'),
      onClose: closeDialog,
      width: 440,
      footer: React.createElement(
        React.Fragment,
        null,
        React.createElement('button', { type: 'button', className: 'tb-btn', onClick: closeDialog }, t('Cancel')),
        React.createElement('span', { className: 'tb-spacer' }),
        React.createElement(
          'button',
          { type: 'button', className: 'tb-btn is-danger', disabled: busy, onClick: remove },
          t('Delete space'),
        ),
      ),
    },
    React.createElement(
      'div',
      { className: 'tb-confirm' },
      React.createElement('p', { className: 'tb-muted' }, t('Delete the space {name}?', { name: spaceName(space, t) })),
      React.createElement('p', { className: 'tb-muted' }, t('Its {n} cards move to the default space.', { n: count })),
    ),
  )
}

function AutomationFields({ t, value, onChange }) {
  const frequency = value.frequency || 'daily'
  const weekdays = Array.isArray(value.weekdays) ? value.weekdays : []
  const toggleDay = day => {
    const next = weekdays.includes(day) ? weekdays.filter(entry => entry !== day) : [...weekdays, day]
    onChange({ weekdays: next.length ? WEEKDAYS.filter(entry => next.includes(entry)) : [] })
  }
  const pickFrequency = id => {
    if (id === 'hourly') onChange({ frequency: id, time: `00:${snapMinute(value.time)}` })
    else onChange({ frequency: id, time: frequency === 'hourly' ? '09:00' : value.time || '09:00' })
  }
  return React.createElement(
    'div',
    { className: 'tb-auto-editor' },
    React.createElement(
      'div',
      { className: 'tb-seg' },
      FREQUENCIES.map(entry =>
        React.createElement(
          'button',
          {
            key: entry.id,
            type: 'button',
            className: frequency === entry.id ? 'is-on' : '',
            onClick: () => pickFrequency(entry.id),
          },
          t(entry.key),
        ),
      ),
    ),
    frequency === 'weekly'
      ? React.createElement(
          'div',
          { className: 'tb-weekdays', role: 'group', 'aria-label': t('Days') },
          WEEKDAYS.map(day =>
            React.createElement(
              'button',
              {
                key: day,
                type: 'button',
                className: weekdays.includes(day) ? 'is-on' : '',
                'aria-pressed': weekdays.includes(day),
                onClick: () => toggleDay(day),
              },
              t(WEEKDAY_LABEL[day]),
            ),
          ),
        )
      : null,
    frequency === 'hourly'
      ? React.createElement(
          'label',
          { className: 'tb-field tb-auto-time' },
          React.createElement('span', null, t('Minute')),
          React.createElement(
            'select',
            {
              value: String(value.time || '00:00').slice(3, 5),
              onChange: event => onChange({ time: `00:${event.target.value}` }),
            },
            HOUR_MINUTES.map(minute => React.createElement('option', { key: minute, value: minute }, `:${minute}`)),
          ),
        )
      : React.createElement(
          'label',
          { className: 'tb-field tb-auto-time' },
          React.createElement('span', null, t('Time')),
          React.createElement('input', {
            type: 'time',
            value: value.time || '09:00',
            onChange: event => onChange({ time: event.target.value || '09:00' }),
          }),
        ),
    React.createElement('p', { className: 'tb-hint' }, t('The card runs on its own and lands in review with the latest result.')),
  )
}

function isRunning(task) {
  if (typeof task.running === 'boolean') return task.running
  return task.column === 'doing'
}

function phaseLabel(task, t) {
  switch (task.phase) {
    case 'queued':
      return t('Queued')
    case 'thinking':
      return t('Thinking')
    case 'tool':
      return t('Running {name}', { name: task.toolName || 'tool' })
    case 'writing':
      return t('Writing result')
    case 'review':
      return t('Waiting for review')
    case 'error':
      return t('Run failed')
    case 'stopped':
      return t('Stopped')
    default:
      return ''
  }
}

export function openSessionById(sessionId) {
  if (!sessionId) return
  try {
    const ui = getClientContext()?.get('uiWorkspace')
    if (ui?.openSession) ui.openSession(sessionId)
    else notify('This deployment cannot open sessions', { error: true })
  } catch (error) {
    notify(error?.message || String(error), { error: true })
  }
}

/** 指针落在卡片上半还是下半，决定插到前面还是后面。 */
function dropSideOf(event, element) {
  const rect = element.getBoundingClientRect()
  return event.clientY < rect.top + rect.height / 2 ? 'before' : 'after'
}

function Card({ task, t }) {
  const running = isRunning(task)
  const accent = COLUMN_META[task.column]?.accent
  const phase = phaseLabel(task, t)
  const boardState = useBoardState()
  const [dropSide, setDropSide] = React.useState(null)
  // 拖拽结束（包括在窗口外松手）时清掉残留的插入提示。
  React.useEffect(() => {
    if (!boardState.dragging) setDropSide(null)
  }, [boardState.dragging])
  const common = {
    draggable: true,
    style: { '--tb-accent': accent },
    tabIndex: 0,
    'aria-label': task.title,
    onClick: () => openDetail(task.id),
    onKeyDown: event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        openDetail(task.id)
      }
    },
    onDragStart: event => {
      event.dataTransfer.effectAllowed = 'move'
      event.dataTransfer.setData('text/task-id', task.id)
      event.currentTarget.classList.add('is-dragging')
      setState({ dragging: task.id })
    },
    onDragEnd: event => {
      event.currentTarget.classList.remove('is-dragging')
      setState({ dragging: null })
    },
    onDragOver: event => {
      const dragged = boardState.dragging
      if (!dragged || dragged === task.id) return
      const source = boardState.tasks.find(entry => entry.id === dragged)
      if (!source || source.column !== task.column) return // 换列交给整列处理
      event.preventDefault()
      event.stopPropagation()
      event.dataTransfer.dropEffect = 'move'
      const side = dropSideOf(event, event.currentTarget)
      if (side !== dropSide) setDropSide(side)
    },
    onDragLeave: event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setDropSide(null)
    },
    onDrop: event => {
      const dragged = boardState.dragging
      if (!dragged || dragged === task.id) return
      const source = boardState.tasks.find(entry => entry.id === dragged)
      if (!source || source.column !== task.column) return
      event.preventDefault()
      event.stopPropagation()
      setDropSide(null)
      actions.reorder(dragged, task.id, dropSideOf(event, event.currentTarget))
    },
  }
  const dropClass = dropSide ? ` is-drop-${dropSide}` : ''
  // 已完成的卡只用两行：标题；完成时间 + 标签。说明、进度和操作留给详情。
  if (task.column === 'done') {
    return React.createElement(
      'article',
      { ...common, className: `tb-card is-compact${dropClass}` },
      React.createElement(
        'div',
        { className: 'tb-done-line' },
        React.createElement('span', { className: 'tb-done-dot', 'aria-hidden': 'true' }),
        React.createElement('h3', { className: 'tb-card-title', title: task.note ? notePreview(task.note, t('Image')) : task.title }, task.title),
      ),
      React.createElement(
        'div',
        { className: 'tb-done-meta' },
        React.createElement(
          'span',
          { title: formatDateTime(task.finishedAt || task.updatedAt, localeId()) },
          formatRelative(task.finishedAt || task.updatedAt, t),
        ),
        task.tag ? React.createElement('span', { className: 'tb-done-tag' }, `#${task.tag}`) : null,
      ),
    )
  }
  return React.createElement(
    'article',
    { ...common, className: `tb-card ${running ? 'is-running' : ''}${dropClass}` },
    React.createElement(
      'div',
      { className: 'tb-card-chips' },
      task.tag ? React.createElement('span', { className: 'tb-chip' }, `#${task.tag}`) : null,
      task.workspacePath
        ? React.createElement(
            'span',
            { className: 'tb-chip is-quiet', title: task.workspacePath },
            React.createElement(IconFolder, { size: 11 }),
            taskWorkspaceLabel(task),
          )
        : null,
      task.automation
        ? React.createElement(
            'span',
            {
              className: `tb-chip is-time ${task.automation.active ? '' : 'is-muted'}`,
              title: automationLabel(task.automation, t),
            },
            React.createElement(IconClock, { size: 11 }),
            automationLabel(task.automation, t),
          )
        : null,
      task.executor === 'codex'
        ? React.createElement(
            'span',
            { className: 'tb-chip is-codex', title: t('Runs over ACP with the local Codex CLI.') },
            React.createElement(IconAgent, { size: 11 }),
            t('Codex'),
          )
        : null,
      task.source === 'session'
        ? React.createElement('span', { className: 'tb-chip is-quiet' }, React.createElement(IconChat, { size: 11 }), t('From a session'))
        : task.sessionId
          ? React.createElement('span', { className: 'tb-chip is-quiet' }, React.createElement(IconChat, { size: 11 }), t('Session'))
          : null,
    ),
    React.createElement('h3', { className: 'tb-card-title' }, task.title),
    task.note ? React.createElement('p', { className: 'tb-card-note' }, notePreview(task.note, t('Image'))) : null,
    running
      ? React.createElement(
          'div',
          { className: 'tb-card-live' },
          React.createElement('span', { className: 'tb-pulse' }),
          React.createElement('span', null, phase),
          task.steps ? React.createElement('span', { className: 'tb-steps' }, `· ${task.steps}`) : null,
        )
      : null,
    React.createElement(
      'div',
      { className: 'tb-card-progress' },
      React.createElement(
        'div',
        { className: 'tb-progress-top' },
        React.createElement('span', null, t('Progress')),
        React.createElement('b', null, `${task.progress}%`),
      ),
      React.createElement(ProgressDots, { value: task.progress }),
    ),
    React.createElement(
      'footer',
      { className: 'tb-card-foot' },
      React.createElement(IconSparkleAvatar, { size: 24 }),
      React.createElement('span', { className: 'tb-time' }, formatRelative(task.updatedAt, t)),
      React.createElement('span', { className: 'tb-spacer' }),
      task.sessionId
        ? React.createElement(IconButton, {
            icon: IconExternal,
            label: t('Open session'),
            onClick: () => openSessionById(task.sessionId),
          })
        : null,
      running
        ? React.createElement(IconButton, {
            icon: IconStop,
            label: t('Stop'),
            onClick: async () => {
              const result = await actions.stop(task.id)
              if (result) notify(t(task.executor === 'codex' ? 'Stopped the Codex run' : 'Stopped the run'))
            },
          })
        : React.createElement(IconButton, {
            icon: IconPlay,
            label: task.sessionId ? t('Rerun') : t('Run'),
            onClick: async () => {
              const result = await actions.dispatch(task.id)
              if (result) notify(t(task.executor === 'codex' ? 'Dispatched to Codex' : 'Dispatched to its session'))
            },
          }),
    ),
  )
}

function Column({ column, tasks, total, t, spaceId, doneRange, onDoneRangeChange }) {
  const meta = COLUMN_META[column]
  const [over, setOver] = React.useState(false)
  const count = column === 'done' ? tasks.length : total
  return React.createElement(
    'section',
    {
      className: `tb-col ${over ? 'is-over' : ''}`,
      'data-column': column,
      style: { '--tb-accent': meta.accent },
      onDragOver: event => {
        event.preventDefault()
        event.dataTransfer.dropEffect = 'move'
        if (!over) setOver(true)
      },
      onDragLeave: event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOver(false)
      },
      onDrop: event => {
        event.preventDefault()
        setOver(false)
        const id = event.dataTransfer.getData('text/task-id')
        if (!id) return
        // 落在列尾空白处：同列拖拽排到该列最后，跨列拖拽照旧换列。
        if (tasks.some(task => task.id === id)) actions.reorder(id, null)
        else actions.move(id, column)
      },
    },
    React.createElement(
      'header',
      { className: 'tb-col-head' },
      React.createElement('span', { className: 'tb-col-dot' }),
      React.createElement('h2', null, t(meta.key)),
      React.createElement('span', { className: 'tb-col-count' }, count),
      React.createElement('span', { className: 'tb-spacer' }),
      column === 'done' && total
        ? React.createElement(IconButton, {
            icon: IconTrash,
            label: t('Clear done'),
            onClick: async () => {
              const result = await actions.clearDone(spaceId)
              if (result) notify(t('Done cards cleared'))
            },
          })
        : null,
      React.createElement(IconButton, { icon: IconPlus, label: t('Add a task'), onClick: () => openAddDialog(column) }),
    ),
    column === 'done'
      ? React.createElement(
          'div',
          { className: 'tb-done-filter' },
          React.createElement(
            'select',
            {
              value: doneRange,
              'aria-label': t('Filter done by date'),
              onChange: event => onDoneRangeChange(event.target.value),
            },
            DONE_FILTERS.map(entry =>
              React.createElement('option', { key: entry.id, value: entry.id }, t(entry.key)),
            ),
          ),
          React.createElement('span', { className: 'tb-done-total' }, t('{n} cards', { n: total })),
        )
      : null,
    React.createElement(
      'div',
      { className: 'tb-col-body' },
      tasks.map(task => React.createElement(Card, { key: task.id, task, t })),
      total === 0
        ? React.createElement('div', { className: 'tb-empty' }, t('No cards yet'))
        : column === 'done' && tasks.length === 0
          ? React.createElement('div', { className: 'tb-empty' }, t('No done cards match this filter'))
          : null,
    ),
  )
}

/**
 * 空间队列按钮：空闲时按顺序执行待办；运行中显示进度并只停后续派发。
 * 队列自然结束 / 手动停止 / 带错误结束都由 active 翻转时提示一次。
 */
function QueueButton({ t, space, tasks }) {
  const queue = space?.queue
  const active = queue?.active === true
  const total = active ? queue.cardIds?.length || 0 : 0
  const done = active ? Math.min(queue.index || 0, total) : 0
  const todo = (tasks || []).filter(task => task.column === 'todo' && !task.automation && !isRunning(task))
  const pending = (tasks || []).filter(task => task.column === 'todo' && !isRunning(task))
  // 一键执行很容易误点，先弹二次确认；队列已在跑时按钮变停止，不需要确认。
  const [confirming, setConfirming] = React.useState(false)
  const wasActive = React.useRef(active)
  React.useEffect(() => {
    if (wasActive.current && !active) {
      if (queue?.stopped) notify(t('Queue stopped; the running card finishes first'))
      else if (queue?.error) notify(t('Queue finished, but some cards need review'), { error: true })
      else notify(t('Queue finished'))
    }
    wasActive.current = active
  }, [active, queue?.stopped, queue?.error])

  React.useEffect(() => {
    // 队列可能从别处启动，确认弹窗别停留在过时状态上。
    if (active) setConfirming(false)
  }, [active])

  const start = async () => {
    setConfirming(false)
    const result = await actions.startQueue(space?.id)
    if (result?.ok) notify(t('Queue started: {n} cards', { n: result.count }))
  }
  const stop = async () => {
    await actions.stopQueue(space?.id)
  }
  const requestStart = () => {
    if (todo.length) setConfirming(true)
  }

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'button',
      {
        type: 'button',
        className: `tb-queue ${active ? 'is-active' : ''}`,
        disabled: !active && !todo.length,
        title: active
          ? t('Stop the queue')
          : todo.length
            ? t('Run {n} todo cards from top to bottom; finished cards go to Done.', { n: todo.length })
            : pending.length
              ? t('Scheduled cards are not part of the queue.')
              : t('Add todo cards to run them in order.'),
        'aria-label': active ? t('Stop the queue') : t('Run todo in order'),
        onClick: active ? stop : requestStart,
      },
      active ? React.createElement('span', { className: 'tb-pulse' }) : React.createElement(IconPlay, { size: 13 }),
      React.createElement('span', null, active ? t('Queue {done}/{total}', { done, total }) : t('Run todo in order')),
      active
        ? React.createElement(IconStop, { size: 13 })
        : todo.length
          ? React.createElement('span', { className: 'tb-queue-count' }, todo.length)
          : null,
    ),
    confirming
      ? React.createElement(
          Modal,
          {
            title: t('Run todo in order?'),
            onClose: () => setConfirming(false),
            width: 440,
            footer: React.createElement(
              React.Fragment,
              null,
              React.createElement('button', { type: 'button', className: 'tb-btn', onClick: () => setConfirming(false) }, t('Cancel')),
              React.createElement('span', { className: 'tb-spacer' }),
              React.createElement(
                'button',
                { type: 'button', className: 'tb-btn is-primary', onClick: start },
                React.createElement(IconPlay, { size: 13 }),
                t('Start'),
              ),
            ),
          },
          React.createElement(
            'div',
            { className: 'tb-confirm' },
            React.createElement(
              'p',
              null,
              t('This runs the {n} todo cards in this space from top to bottom.', { n: todo.length }),
            ),
            React.createElement('p', { className: 'tb-muted' }, t('Finished cards move to Done; failed cards stay in review.')),
          ),
        )
      : null,
  )
}

const VIEWS = [
  { id: 'board', key: 'Task board' },
  { id: 'calendar', key: 'Calendar' },
]

function monthOf(date, locale) {
  try {
    return new Intl.DateTimeFormat(locale, { month: 'long' }).format(date)
  } catch {
    return ''
  }
}

function ViewTabs({ t, view }) {
  return React.createElement(
    'div',
    { className: 'tb-viewtabs', role: 'tablist', 'aria-label': t('View') },
    VIEWS.map(entry =>
      React.createElement(
        'button',
        {
          key: entry.id,
          type: 'button',
          role: 'tab',
          'aria-selected': view === entry.id,
          className: view === entry.id ? 'is-on' : '',
          onClick: () => setView(entry.id),
        },
        t(entry.key),
      ),
    ),
  )
}

function Header({ t, view, week, onShiftWeek, tasks, query, filter, spaces, activeSpaceId, spaceCounts, activeSpace, weekEventCount, macCalendarAvailable, calendarFilterCount }) {
  const now = new Date()
  const locale = localeId()
  const calendar = view === 'calendar'
  let month = ''
  let day = ''
  try {
    month = monthOf(calendar && week?.[3] ? new Date(`${week[3]}T00:00:00`) : now, locale)
    day = new Intl.DateTimeFormat(locale, { month: 'long', day: 'numeric', weekday: 'long' }).format(now)
  } catch {
    month = ''
    day = now.toDateString()
  }
  const running = tasks.filter(task => task.column === 'doing').length
  const review = tasks.filter(task => task.column === 'review').length
  return React.createElement(
    'header',
    { className: calendar ? 'tb-head tb-cal-header' : 'tb-head' },
    React.createElement(
      'div',
      { className: 'tb-head-main' },
      React.createElement(
        'div',
        { className: 'tb-head-id' },
        React.createElement(
          'div',
          { className: 'tb-head-title' },
          React.createElement(ViewTabs, { t, view }),
          month ? React.createElement('span', { className: 'tb-kicker' }, month) : null,
        ),
        !calendar && React.createElement(
          'p',
          { className: 'tb-head-date' },
          t('Today is {date}', { date: day }),
          React.createElement('span', { className: 'tb-sep' }, '·'),
          t('{n} running', { n: running }),
          React.createElement('span', { className: 'tb-sep' }, '·'),
          t('{n} to review', { n: review }),
        ),
      ),
      React.createElement(
        'div',
        { className: 'tb-head-top-actions' },
        calendar
          ? React.createElement(
              'div',
              { className: 'tb-weeknav', role: 'group', 'aria-label': t('Calendar') },
              React.createElement(
                'button',
                {
                  type: 'button',
                  className: 'tb-weeknav-step',
                  title: t('Previous week'),
                  'aria-label': t('Previous week'),
                  onClick: () => onShiftWeek(-7),
                },
                React.createElement(IconChevronLeft, { size: 15 }),
              ),
              React.createElement('button', { type: 'button', onClick: () => onShiftWeek(0) }, t('This week')),
              React.createElement(
                'button',
                {
                  type: 'button',
                  className: 'tb-weeknav-step',
                  title: t('Next week'),
                  'aria-label': t('Next week'),
                  onClick: () => onShiftWeek(7),
                },
                React.createElement(IconChevron, { size: 15 }),
              ),
            )
          : React.createElement(
              React.Fragment,
              null,
              React.createElement(SpaceMenu, { t, spaces, activeSpaceId, counts: spaceCounts }),
              React.createElement(QueueButton, { key: activeSpace?.id, t, space: activeSpace, tasks }),
            ),
      ),
    ),
    React.createElement(
      'div',
      { className: calendar ? 'tb-cal-toolbar' : 'tb-head-bottom' },
      calendar
        ? React.createElement(
            React.Fragment,
            null,
            React.createElement(
              'p',
              { className: 'tb-head-date tb-weekmeta' },
              React.createElement('b', null, formatWeekRange(week, locale)),
              React.createElement('span', { className: 'tb-cal-week-count' },
                React.createElement('span', { className: 'tb-sep', 'aria-hidden': 'true' }, '·'),
                t('{n} events this week', { n: weekEventCount }),
              ),
            ),
            React.createElement(
              'div',
              { className: 'tb-head-bottom-actions tb-cal-head-actions' },
              React.createElement('button', {
                type: 'button', className: `tb-btn tb-cal-tool ${calendarFilterCount === null ? '' : 'is-filtered'}`,
                'aria-haspopup': 'dialog',
                title: t('Show calendars'),
                onClick: () => setState({ dialog: { kind: 'calendar-filter' } }),
              }, React.createElement(IconFilter, { size: 15 }),
              React.createElement('span', { className: 'tb-cal-tool-label' }, t('Show calendars')),
              calendarFilterCount !== null && React.createElement('span', {
                className: 'tb-cal-tool-count', 'aria-label': t('{n} calendars selected', { n: calendarFilterCount }),
              }, calendarFilterCount)),
              macCalendarAvailable && React.createElement('button', {
                type: 'button', className: 'tb-btn tb-cal-tool', 'aria-haspopup': 'dialog',
                title: t('Import / export'),
                onClick: () => setState({ dialog: { kind: 'mac-calendar' } }),
              }, React.createElement(IconTransfer, { size: 15 }),
              React.createElement('span', { className: 'tb-cal-tool-label' }, t('Import / export'))),
              React.createElement(
                'button',
                {
                  type: 'button',
                  className: 'tb-primary tb-cal-create',
                  title: t('New event'),
                  onClick: () =>
                    openNewEventDialog({
                      date: week?.includes(todayKey()) ? todayKey() : week?.[0] || todayKey(),
                      start: 9 * 60,
                      end: 10 * 60,
                    }),
                },
                React.createElement(IconPlus, { size: 15 }),
                React.createElement('span', { className: 'tb-cal-tool-label' }, t('New event')),
              ),
            ),
          )
        : React.createElement(
            React.Fragment,
            null,
            React.createElement(
              'div',
              { className: 'tb-head-overview' },
              React.createElement(
                'div',
                { className: 'tb-filters', role: 'group', 'aria-label': t('Task board overview') },
                FILTERS.map(entry =>
                  React.createElement(
                    'button',
                    {
                      key: entry.id,
                      type: 'button',
                      className: filter === entry.id ? 'is-on' : '',
                      'aria-pressed': filter === entry.id,
                      onClick: () => setFilter(entry.id),
                    },
                    t(entry.key),
                  ),
                ),
              ),
              React.createElement(
                'label',
                { className: 'tb-search' },
                React.createElement(IconSearch, { size: 15 }),
                React.createElement('input', {
                  type: 'search',
                  value: query,
                  placeholder: t('Search cards'),
                  'aria-label': t('Search cards'),
                  onChange: event => setQuery(event.target.value),
                }),
                query
                  ? React.createElement('button', {
                      type: 'button',
                      className: 'tb-search-clear',
                      'aria-label': t('Close'),
                      onClick: () => setQuery(''),
                    }, React.createElement(IconX, { size: 13 }))
                  : null,
              ),
            ),
            React.createElement(
              'div',
              { className: 'tb-head-bottom-actions' },
              React.createElement(
                'button',
                { type: 'button', className: 'tb-primary', onClick: () => openAddDialog('todo') },
                React.createElement(IconPlus, { size: 15 }),
                t('New task'),
              ),
              React.createElement(AgentButton, { t }),
            ),
          ),
    ),
  )
}

function AgentButton({ t }) {
  const state = useBoardState()
  const status = state.agent?.status
  const tone = status?.state || 'unknown'
  const label = status?.state === 'ready' ? t('Codex available') : t('Codex runtime')
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `tb-agentbtn is-${tone}`,
      onClick: () => openAgentDialog(),
      title: `${label} · ${status?.message || t('Not checked yet')}`,
      'aria-label': t('Codex agent'),
    },
    React.createElement(IconAgent, { size: 16 }),
    React.createElement('span', { className: 'tb-agentdot', 'aria-hidden': 'true' }),
  )
}

function AddDialog({ t, defaultColumn, tags, workspaces, spaceId }) {
  const [title, setTitle] = React.useState('')
  const [note, setNote] = React.useState('')
  const [tag, setTag] = React.useState('')
  const [column, setColumn] = React.useState(defaultColumn || 'todo')
  const [workspaceId, setWorkspaceId] = React.useState('')
  const [executor, setExecutor] = React.useState('dsh')
  const [repeatOn, setRepeatOn] = React.useState(false)
  const [rule, setRule] = React.useState(defaultAutomation)
  const [busy, setBusy] = React.useState(false)
  const inputRef = React.useRef(null)
  React.useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const list = Array.isArray(workspaces) ? workspaces : []
  const boardState = useBoardState()
  const codexReady = boardState.agent?.status?.state === 'ready'

  const submit = async event => {
    event.preventDefault()
    if (!title.trim() || busy) return
    setBusy(true)
    const picked = workspaceId ? list.find(entry => entry.id === workspaceId) : null
    const payload = {
      title,
      note,
      tag,
      column,
      spaceId,
      executor,
      workspaceId: picked?.id ?? null,
      workspacePath: picked?.path ?? null,
      workspaceTitle: picked?.title ?? null,
    }
    if (repeatOn) payload.automation = automationPayload(rule)
    const result = await actions.add(payload)
    setBusy(false)
    if (result) {
      closeDialog()
      if (result.warning) notify(result.warning, { error: true })
      else notify(t('Card added'))
    }
  }

  return React.createElement(
    'form',
    { className: 'tb-form', onSubmit: submit, id: 'tb-add-form' },
    React.createElement(
      'label',
      { className: 'tb-field' },
      React.createElement('span', null, t('Title')),
      React.createElement('input', {
        ref: inputRef,
        value: title,
        required: true,
        maxLength: 200,
        placeholder: t('What needs to happen?'),
        onChange: event => setTitle(event.target.value),
      }),
    ),
    React.createElement(
      'div',
      { className: 'tb-field tb-note-field' },
      React.createElement('span', null, t('Notes')),
      React.createElement(NoteField, {
        value: note,
        onChange: setNote,
        t,
        rows: 3,
        placeholder: t('Any details, links, or acceptance criteria.'),
        ariaLabel: t('Notes'),
      }),
    ),
    React.createElement(
      'div',
      { className: 'tb-field-row' },
      React.createElement(
        'label',
        { className: 'tb-field' },
        React.createElement('span', null, t('Tag')),
        React.createElement('input', {
          value: tag,
          maxLength: 24,
          placeholder: t('Tag'),
          onChange: event => setTag(event.target.value),
        }),
      ),
      React.createElement(
        'div',
        { className: 'tb-field' },
        React.createElement('span', null, t('Column')),
        React.createElement(
          'div',
          { className: 'tb-seg' },
          Object.keys(COLUMN_META).map(key =>
            React.createElement(
              'button',
              {
                key,
                type: 'button',
                className: column === key ? 'is-on' : '',
                style: { '--tb-accent': COLUMN_META[key].accent },
                onClick: () => setColumn(key),
              },
              React.createElement('i'),
              t(COLUMN_META[key].key),
            ),
          ),
        ),
      ),
    ),
    tags.length
      ? React.createElement(
          'div',
          { className: 'tb-tagrow' },
          tags.slice(0, 6).map(value =>
            React.createElement(
              'button',
              { key: value, type: 'button', className: 'tb-tagchip', onClick: () => setTag(value) },
              `#${value}`,
            ),
          ),
        )
      : null,
    React.createElement(
      'label',
      { className: 'tb-field' },
      React.createElement('span', null, t('Workspace')),
      React.createElement(
        'select',
        { value: workspaceId, onChange: event => setWorkspaceId(event.target.value) },
        React.createElement('option', { value: '' }, t('Default directory')),
        list.map(entry => React.createElement('option', { key: entry.id, value: entry.id }, workspaceLabel(entry))),
      ),
    ),
    React.createElement(
      'div',
      { className: 'tb-field' },
      React.createElement('span', null, t('Executor')),
      React.createElement(
        'div',
        { className: 'tb-seg tb-exec-seg' },
        React.createElement(
          'button',
          { type: 'button', className: executor === 'dsh' ? 'is-on' : '', onClick: () => setExecutor('dsh') },
          t('DSH session'),
        ),
        React.createElement(
          'button',
          {
            type: 'button',
            className: executor === 'codex' ? 'is-on' : '',
            disabled: !codexReady,
            title: codexReady ? t('Runs over ACP with the local Codex CLI.') : t('Open the agent settings to check Codex.'),
            onClick: () => setExecutor('codex'),
          },
          React.createElement(IconAgent, { size: 12 }),
          t('Codex (ACP)'),
        ),
      ),
      React.createElement(
        'p',
        { className: 'tb-hint' },
        executor === 'codex'
          ? t('Codex runs this card over ACP in its workspace. Automation still works.')
          : t('DSH runs this card in a session it owns.'),
      ),
    ),
    React.createElement(
      'div',
      { className: 'tb-field tb-auto-field' },
      React.createElement('span', null, t('Automation')),
      React.createElement(
        'div',
        { className: 'tb-seg' },
        React.createElement(
          'button',
          { type: 'button', className: repeatOn ? '' : 'is-on', onClick: () => setRepeatOn(false) },
          t('Off'),
        ),
        React.createElement(
          'button',
          { type: 'button', className: repeatOn ? 'is-on' : '', onClick: () => setRepeatOn(true) },
          React.createElement(IconClock, { size: 12 }),
          t('On a schedule'),
        ),
      ),
    ),
    repeatOn
      ? React.createElement(AutomationFields, {
          t,
          value: rule,
          onChange: patch => setRule(current => ({ ...current, ...patch })),
        })
      : null,
    React.createElement(
      'div',
      { className: 'tb-dialog-foot' },
      React.createElement(
        'button',
        { type: 'button', className: 'tb-btn', onClick: closeDialog },
        t('Cancel'),
      ),
      React.createElement('span', { className: 'tb-spacer' }),
      React.createElement(
        'button',
        { type: 'submit', className: 'tb-btn is-primary', disabled: busy || !title.trim() },
        t('Create'),
      ),
    ),
  )
}

function DetailSheet({ task, t, workspaces }) {
  const [confirmDelete, setConfirmDelete] = React.useState(false)
  const [confirmRemove, setConfirmRemove] = React.useState(false)
  const [editing, setEditing] = React.useState(false)
  const [saving, setSaving] = React.useState(false)
  const [draft, setDraft] = React.useState(defaultAutomation)
  const [noteEditing, setNoteEditing] = React.useState(false)
  const [noteDraft, setNoteDraft] = React.useState('')
  const [noteSaving, setNoteSaving] = React.useState(false)
  const [titleEditing, setTitleEditing] = React.useState(false)
  const [titleDraft, setTitleDraft] = React.useState('')
  const [titleSaving, setTitleSaving] = React.useState(false)
  const [columnSaving, setColumnSaving] = React.useState(false)
  React.useEffect(() => {
    setConfirmDelete(false)
    setConfirmRemove(false)
    setEditing(false)
    setNoteEditing(false)
    setNoteSaving(false)
    setTitleEditing(false)
    setTitleSaving(false)
    setColumnSaving(false)
  }, [task.id])
  const meta = COLUMN_META[task.column]
  const running = isRunning(task)
  const phase = phaseLabel(task, t)
  const boardState = useBoardState()
  const codexReady = boardState.agent?.status?.state === 'ready'
  const workspaceList = Array.isArray(workspaces) ? workspaces : []

  const changeExecutor = async next => {
    if (next === task.executor || running) return
    const result = await actions.update(task.id, { executor: next })
    if (result) notify(result.warning || t('Executor updated'), { error: Boolean(result.warning) })
  }

  // 手动改状态：走和拖拽同一个 move 接口，自动化卡的暂停/恢复仍在 Host 侧同步。
  const changeColumn = async next => {
    if (next === task.column || columnSaving) return
    setColumnSaving(true)
    const result = await actions.move(task.id, next)
    setColumnSaving(false)
    if (result) notify(result.warning || t('Status updated'), { error: Boolean(result.warning) })
  }
  const savedWorkspace = task.workspacePath
    ? workspaceList.find(entry => entry.id === task.workspaceId) || workspaceList.find(entry => entry.path === task.workspacePath)
    : null
  const savedKey = task.workspacePath && !savedWorkspace ? `path:${task.workspacePath}` : ''
  const workspaceValue = savedWorkspace ? savedWorkspace.id : savedKey

  const changeWorkspace = async event => {
    const value = event.target.value
    let payload
    if (!value) {
      payload = { workspaceId: null, workspacePath: null, workspaceTitle: null }
    } else if (value.startsWith('path:')) {
      payload = { workspaceId: null, workspacePath: value.slice(5), workspaceTitle: task.workspaceTitle || null }
    } else {
      const entry = workspaceList.find(item => item.id === value)
      if (!entry) return
      payload = { workspaceId: entry.id, workspacePath: entry.path, workspaceTitle: entry.title || null }
    }
    const result = await actions.update(task.id, payload)
    if (result) notify(result.warning || t('Workspace updated'), { error: Boolean(result.warning) })
  }

  const startEditing = () => {
    const automation = task.automation
    setDraft(
      automation
        ? {
            frequency: automation.frequency === 'custom' ? 'daily' : automation.frequency,
            time: automation.time || '09:00',
            weekdays: Array.isArray(automation.weekdays) && automation.weekdays.length ? [...automation.weekdays] : [todayWeekday()],
          }
        : defaultAutomation(),
    )
    setEditing(true)
  }

  const saveAutomation = async () => {
    if (saving) return
    setSaving(true)
    const result = await actions.update(task.id, { automation: automationPayload(draft) })
    setSaving(false)
    if (result) {
      setEditing(false)
      notify(result.warning ? result.warning : t('Automation updated'), { error: Boolean(result.warning) })
    }
  }

  const startTitleEdit = () => {
    setTitleDraft(task.title)
    setTitleEditing(true)
  }

  const saveTitle = async () => {
    const next = titleDraft.trim().slice(0, 200)
    if (!next || titleSaving) return
    setTitleSaving(true)
    const result = await actions.update(task.id, { title: next })
    setTitleSaving(false)
    if (result) {
      setTitleEditing(false)
      notify(t('Title updated'))
    }
  }

  const startNoteEdit = () => {
    setNoteDraft(task.note || '')
    setNoteEditing(true)
  }

  const saveNote = async () => {
    if (noteSaving) return
    setNoteSaving(true)
    const result = await actions.update(task.id, { note: noteDraft })
    setNoteSaving(false)
    if (result) {
      setNoteEditing(false)
      notify(t('Description updated'))
    }
  }

  const toggleAutomation = async () => {
    if (!task.automation) return
    const active = !task.automation.active
    const result = await actions.update(task.id, { automation: { active } })
    if (result) {
      if (result.warning) notify(result.warning, { error: true })
      else notify(active ? t('Automation resumed') : t('Automation paused'))
    }
  }

  const removeAutomation = async () => {
    if (!confirmRemove) {
      setConfirmRemove(true)
      return
    }
    const result = await actions.update(task.id, { automation: { frequency: 'none' } })
    if (result) {
      setConfirmRemove(false)
      if (result.warning) notify(result.warning, { error: true })
      else notify(t('Automation removed'))
    }
  }

  const remove = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true)
      return
    }
    closeDetail()
    const result = await actions.remove(task.id)
    if (result) notify(t('Card deleted'))
  }

  const cancelEdits = () => {
    if (titleEditing) {
      setTitleEditing(false)
      return true
    }
    if (noteEditing) {
      setNoteEditing(false)
      return true
    }
    return false
  }

  return React.createElement(
    Modal,
    {
      side: true,
      title: task.title,
      titleNode: titleEditing
        ? React.createElement(
            'div',
            { className: 'tb-title-edit' },
            React.createElement('input', {
              value: titleDraft,
              maxLength: 200,
              autoFocus: true,
              'aria-label': t('Title'),
              onChange: event => setTitleDraft(event.target.value),
              onKeyDown: event => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  void saveTitle()
                }
              },
            }),
          )
        : undefined,
      actions: titleEditing
        ? React.createElement(
            React.Fragment,
            null,
            React.createElement(IconButton, {
              icon: IconCheck,
              label: t('Save'),
              disabled: titleSaving || !titleDraft.trim(),
              onClick: saveTitle,
            }),
            React.createElement(IconButton, { icon: IconX, label: t('Cancel'), onClick: () => setTitleEditing(false) }),
          )
        : React.createElement(IconButton, { icon: IconPencil, label: t('Rename'), onClick: startTitleEdit }),
      onEscape: () => {
        if (!cancelEdits()) closeDetail()
      },
      onClose: closeDetail,
      footer: React.createElement(
        React.Fragment,
        null,
        React.createElement('button', { type: 'button', className: `tb-btn is-danger ${confirmDelete ? 'is-armed' : ''}`, onClick: remove }, confirmDelete ? t('Delete twice to confirm') : t('Delete')),
        React.createElement('span', { className: 'tb-spacer' }),
        React.createElement(
          'button',
          {
            type: 'button',
            className: 'tb-btn',
            onClick: async () => {
              const result = await actions.move(task.id, 'todo')
              if (result) closeDetail()
            },
          },
          t('Back to todo'),
        ),
        task.column === 'done'
          ? null
          : React.createElement(
              'button',
              {
                type: 'button',
                className: 'tb-btn is-primary',
                onClick: async () => {
                  if (running) {
                    const result = await actions.stop(task.id)
                    if (result) notify(t('Stopped the run'))
                    return
                  }
                  const result = await actions.dispatch(task.id)
                  if (result) notify(t(task.executor === 'codex' ? 'Dispatched to Codex' : 'Dispatched to its session'))
                },
              },
              running ? t('Stop') : task.sessionId ? t('Rerun') : t('Run'),
            ),
        task.column === 'review'
          ? React.createElement(
              'button',
              {
                type: 'button',
                className: 'tb-btn is-primary',
                onClick: async () => {
                  const result = await actions.accept(task.id)
                  if (result) {
                    notify(t(task.automation ? 'Accepted, back to todo' : 'Card accepted'))
                    closeDetail()
                  }
                },
              },
              t(task.automation ? 'Accept this run' : 'Accept'),
            )
          : null,
      ),
    },
    React.createElement(
      'div',
      { className: 'tb-detail' },
      React.createElement(
        'div',
        { className: 'tb-detail-chips' },
        React.createElement(StatusPill, { column: task.column, label: t(meta.key), accent: meta.accent }),
        task.tag ? React.createElement('span', { className: 'tb-chip' }, `#${task.tag}`) : null,
        task.source === 'session'
          ? React.createElement('span', { className: 'tb-chip is-quiet' }, React.createElement(IconChat, { size: 11 }), t('From a session'))
          : null,
      ),
      running
        ? React.createElement(
            'div',
            { className: 'tb-card-live' },
            React.createElement('span', { className: 'tb-pulse' }),
            React.createElement('span', null, phase),
            task.steps ? React.createElement('span', { className: 'tb-steps' }, `${t('Steps')} · ${task.steps}`) : null,
          )
        : null,
      React.createElement(
        'section',
        { className: 'tb-block' },
        React.createElement(
          'div',
          { className: 'tb-progress-top' },
          React.createElement('span', null, t('Progress')),
          React.createElement('b', null, `${task.progress}%`),
        ),
        React.createElement('div', { className: 'tb-bar' }, React.createElement('i', { style: { width: `${task.progress}%` } })),
      ),
      React.createElement(
        'section',
        { className: 'tb-block' },
        React.createElement('h4', null, t('Status')),
        React.createElement(
          'div',
          { className: 'tb-seg tb-status-seg', role: 'group', 'aria-label': t('Status') },
          Object.keys(COLUMN_META).map(key =>
            React.createElement(
              'button',
              {
                key,
                type: 'button',
                className: task.column === key ? 'is-on' : '',
                style: { '--tb-accent': COLUMN_META[key].accent },
                'aria-pressed': task.column === key,
                disabled: columnSaving,
                onClick: () => changeColumn(key),
              },
              React.createElement('i'),
              t(COLUMN_META[key].key),
            ),
          ),
        ),
        task.automation
          ? React.createElement('p', { className: 'tb-hint' }, t('Done pauses the automation; moving the card out resumes it.'))
          : null,
      ),
      React.createElement(
        'section',
        { className: 'tb-block tb-auto-block' },
        React.createElement(
          'div',
          { className: 'tb-auto-head' },
          React.createElement('h4', null, t('Description')),
        ),
        noteEditing
          ? React.createElement(
              React.Fragment,
              null,
              React.createElement(
                'div',
                { className: 'tb-field tb-note-field' },
                React.createElement(NoteField, {
                  value: noteDraft,
                  onChange: setNoteDraft,
                  t,
                  rows: 6,
                  autoFocus: true,
                  placeholder: t('Any details, links, or acceptance criteria.'),
                  ariaLabel: t('Description'),
                }),
              ),
              React.createElement(
                'div',
                { className: 'tb-auto-actions' },
                React.createElement('button', { type: 'button', className: 'tb-btn', onClick: () => setNoteEditing(false) }, t('Cancel')),
                React.createElement(
                  'button',
                  { type: 'button', className: 'tb-btn is-primary', disabled: noteSaving, onClick: saveNote },
                  t('Save'),
                ),
              ),
            )
          : React.createElement(
              React.Fragment,
              null,
              task.note
                ? React.createElement(NoteBody, { text: task.note, t, className: 'tb-prose-note' })
                : React.createElement('p', { className: 'tb-muted' }, t('No description yet.')),
              React.createElement(
                'div',
                { className: 'tb-auto-actions' },
                React.createElement(
                  'button',
                  { type: 'button', className: 'tb-btn', onClick: startNoteEdit },
                  task.note ? t('Edit description') : t('Add description'),
                ),
              ),
            ),
      ),
      React.createElement(
        'section',
        { className: 'tb-block' },
        React.createElement('h4', null, t('Workspace')),
        React.createElement(
          'label',
          { className: 'tb-field tb-workspace' },
          React.createElement(
            'select',
            { value: workspaceValue, onChange: changeWorkspace, 'aria-label': t('Workspace') },
            React.createElement('option', { value: '' }, t('Default directory')),
            workspaceList.map(entry =>
              React.createElement('option', { key: entry.id, value: entry.id }, workspaceLabel(entry)),
            ),
            savedKey
              ? React.createElement(
                  'option',
                  { value: savedKey },
                  `${task.workspaceTitle || baseName(task.workspacePath)} · ${t('Removed workspace')}`,
                )
              : null,
          ),
          task.workspacePath
            ? React.createElement('code', { className: 'tb-workspace-path' }, task.workspacePath)
            : null,
        ),
        React.createElement(
          'p',
          { className: 'tb-hint' },
          task.automation
            ? t('Scheduled runs start here too.')
            : t('A new session starts in this workspace when you start the card.'),
        ),
      ),
      React.createElement(
        'section',
        { className: 'tb-block' },
        React.createElement('h4', null, t('Executor')),
        React.createElement(
          'div',
          { className: 'tb-seg tb-exec-seg' },
          React.createElement(
            'button',
            {
              type: 'button',
              className: task.executor === 'dsh' ? 'is-on' : '',
              disabled: running,
              onClick: () => changeExecutor('dsh'),
            },
            t('DSH session'),
          ),
          React.createElement(
            'button',
            {
              type: 'button',
              className: task.executor === 'codex' ? 'is-on' : '',
              disabled: running || (!codexReady && task.executor !== 'codex'),
              onClick: () => changeExecutor('codex'),
            },
            React.createElement(IconAgent, { size: 12 }),
            t('Codex (ACP)'),
          ),
        ),
        React.createElement(
          'p',
          { className: 'tb-hint' },
          running
            ? t('Stop the run before switching executor.')
            : task.executor === 'codex'
              ? t('Codex runs this card over ACP in its workspace. Automation still works.')
              : t('DSH runs this card in a session it owns.'),
        ),
      ),
      React.createElement(
        'section',
        { className: 'tb-block tb-auto-block' },
        React.createElement(
          'div',
          { className: 'tb-auto-head' },
          React.createElement('h4', null, t('Automation')),
          task.automation
            ? React.createElement(
                'span',
                { className: `tb-auto-state ${task.automation.active ? 'is-live' : ''}` },
                task.automation.active ? t('Scheduled') : t('Paused'),
              )
            : null,
        ),
        editing
          ? React.createElement(
              React.Fragment,
              null,
              React.createElement(AutomationFields, {
                t,
                value: draft,
                onChange: patch => setDraft(current => ({ ...current, ...patch })),
              }),
              React.createElement(
                'div',
                { className: 'tb-auto-actions' },
                React.createElement('button', { type: 'button', className: 'tb-btn', onClick: () => setEditing(false) }, t('Cancel')),
                React.createElement(
                  'button',
                  { type: 'button', className: 'tb-btn is-primary', disabled: saving, onClick: saveAutomation },
                  t('Save'),
                ),
              ),
            )
          : task.automation
            ? React.createElement(
                React.Fragment,
                null,
                React.createElement(
                  'div',
                  { className: 'tb-auto-rule' },
                  React.createElement(IconClock, { size: 14 }),
                  React.createElement('span', null, automationLabel(task.automation, t)),
                ),
                React.createElement(
                  'dl',
                  { className: 'tb-auto-meta' },
                  React.createElement('dt', null, t('Next run')),
                  React.createElement(
                    'dd',
                    null,
                    task.automation.runtime?.nextAt
                      ? formatDateTime(task.automation.runtime.nextAt, localeId())
                      : t('No upcoming run'),
                  ),
                  React.createElement('dt', null, t('Last run')),
                  React.createElement(
                    'dd',
                    null,
                    task.automation.lastFiredAt ? formatRelative(task.automation.lastFiredAt, t) : t('Not run yet'),
                  ),
                ),
                React.createElement(
                  'div',
                  { className: 'tb-auto-actions' },
                  React.createElement('button', { type: 'button', className: 'tb-btn', onClick: toggleAutomation }, task.automation.active ? t('Pause') : t('Resume')),
                  React.createElement('button', { type: 'button', className: 'tb-btn', onClick: startEditing }, t('Edit rule')),
                  React.createElement(
                    'button',
                    { type: 'button', className: `tb-btn is-danger ${confirmRemove ? 'is-armed' : ''}`, onClick: removeAutomation },
                    confirmRemove ? t('Delete twice to confirm') : t('Remove automation'),
                  ),
                ),
              )
            : React.createElement(
                React.Fragment,
                null,
                React.createElement('p', { className: 'tb-muted' }, t('This card only runs when you start it.')),
                React.createElement(
                  'div',
                  { className: 'tb-auto-actions' },
                  React.createElement(
                    'button',
                    { type: 'button', className: 'tb-btn', onClick: startEditing },
                    React.createElement(IconSpark, { size: 13 }),
                    t('Make it automatic'),
                  ),
                ),
              ),
      ),
      React.createElement(
        'section',
        { className: 'tb-block' },
        React.createElement('h4', null, task.executor === 'codex' ? t('Codex run') : t('Session')),
        task.executor === 'codex'
          ? task.codex?.sessionId
            ? React.createElement(
                'div',
                { className: 'tb-session' },
                React.createElement('code', null, task.codex.sessionId.slice(0, 12)),
                task.codex.model
                  ? React.createElement('span', { className: 'tb-chip is-quiet' }, task.codex.model)
                  : null,
                task.codex.stopReason
                  ? React.createElement('span', { className: 'tb-chip is-quiet' }, task.codex.stopReason)
                  : null,
              )
            : React.createElement(
                'p',
                { className: 'tb-muted' },
                t('No Codex run yet.'),
                ' ',
                t('Codex starts in this workspace when you run the card.'),
              )
          : task.sessionId
          ? React.createElement(
              'div',
              { className: 'tb-session' },
              React.createElement('code', null, task.sessionId.slice(0, 8)),
              React.createElement(IconButton, {
                icon: IconExternal,
                label: t('Open session'),
                onClick: () => openSessionById(task.sessionId),
              }),
            )
          : React.createElement(
              'p',
              { className: 'tb-muted' },
              t('No session yet'),
              ' ',
              t('A session is created the first time you run this card.'),
            ),
      ),
      React.createElement(
        'section',
        { className: 'tb-block' },
        React.createElement('h4', null, t('Latest result')),
        task.result
          ? React.createElement('pre', { className: 'tb-result' }, task.result)
          : React.createElement('p', { className: 'tb-muted' }, t('No result yet.')),
        task.error ? React.createElement('p', { className: 'tb-error' }, task.error) : null,
      ),
      React.createElement(
        'div',
        { className: 'tb-meta' },
        t('Created'),
        ' ',
        formatDateTime(task.createdAt, localeId()),
        ' · ',
        t('Updated'),
        ' ',
        formatRelative(task.updatedAt, t),
      ),
    ),
  )
}

export function BoardPanel() {
  const t = useT()
  const state = useBoardState()
  const rootRef = React.useRef(null)
  const [width, setWidth] = React.useState(1200)
  const [week, setWeek] = React.useState(() => weekDays(todayKey()))
  const shiftWeek = delta =>
    setWeek(current => {
      const base = delta === 0 ? todayKey() : addDays(current[0], delta)
      return weekDays(base)
    })

  React.useEffect(() => {
    refresh()
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') refresh()
    }, 2500)
    return () => clearInterval(timer)
  }, [])

  React.useEffect(() => {
    const element = rootRef.current
    if (!element) return undefined
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const spaces = state.spaces.length ? state.spaces : [{ id: DEFAULT_SPACE_ID, name: '', order: 0 }]
  const activeSpaceId = spaces.some(space => space.id === state.activeSpaceId) ? state.activeSpaceId : spaces[0].id
  const activeSpace = spaces.find(space => space.id === activeSpaceId) || spaces[0]
  const spaceTasks = state.tasks.filter(task => (task.spaceId || DEFAULT_SPACE_ID) === activeSpaceId)
  const calendarFilter = state.calendarFilter === null ? null : new Set(state.calendarFilter)
  const weekEvents = state.events.filter(event => (calendarFilter === null || calendarFilter.has(calendarSourceKey(event)))
    && week.some(day => eventOnDay(event, day)))
  const eventSpaces = spaces.map(space => ({ id: space.id, label: spaceName(space, t) }))
  const spaceCounts = {}
  for (const task of state.tasks) {
    const id = task.spaceId || DEFAULT_SPACE_ID
    spaceCounts[id] = (spaceCounts[id] || 0) + 1
  }

  const detailTask = state.detailId ? state.tasks.find(task => task.id === state.detailId) : null
  const tags = [...new Set(spaceTasks.map(task => task.tag).filter(Boolean))]
  const query = state.query.trim().toLowerCase()

  const visible = spaceTasks.filter(task => {
    if (state.filter === 'active' && task.column !== 'doing') return false
    if (state.filter === 'review' && task.column !== 'review') return false
    if (task.column === 'done' && !doneInRange(task, state.doneRange)) return false
    if (!query) return true
    return [task.title, task.note ? notePreview(task.note) : '', task.tag, task.workspaceTitle].some(value => String(value || '').toLowerCase().includes(query))
  })

  const hasNonDone = spaceTasks.some(task => task.column !== 'done')
  const dialogKind = state.dialog?.kind || 'task'
  const removeSpaceTarget = dialogKind === 'remove-space' ? spaces.find(space => space.id === state.dialog.id) : null
  const removeSpaceCount = removeSpaceTarget
    ? state.tasks.filter(task => (task.spaceId || DEFAULT_SPACE_ID) === removeSpaceTarget.id).length
    : 0

  return React.createElement(
    'div',
    { className: `tb-root ${width < 980 ? 'is-narrow' : ''}`, ref: rootRef },
    React.createElement('style', null, css),
    React.createElement('div', { className: 'tb-ambient', 'aria-hidden': 'true' }, React.createElement('i'), React.createElement('i'), React.createElement('i')),
    React.createElement(Header, {
      t,
      view: state.view,
      week,
      onShiftWeek: shiftWeek,
      tasks: spaceTasks,
      query: state.query,
      filter: state.filter,
      spaces,
      activeSpaceId,
      spaceCounts,
      activeSpace,
      weekEventCount: weekEvents.length,
      macCalendarAvailable: state.macCalendarAvailable,
      calendarFilterCount: calendarFilter === null ? null
        : [...new Set(['board', ...state.events.map(calendarSourceKey)])].filter(id => calendarFilter.has(id)).length,
    }),
    state.error && !state.loaded
      ? React.createElement(
          'div',
          { className: 'tb-fail' },
          React.createElement('p', null, t('Could not reach the board')),
          React.createElement('span', null, state.error),
          React.createElement('button', { type: 'button', className: 'tb-btn', onClick: () => refresh() }, React.createElement(IconRefresh, { size: 14 }), t('Retry')),
        )
      : !state.loaded
        ? React.createElement('div', { className: 'tb-loading' }, t('Loading board…'))
        : state.view === 'calendar'
          ? React.createElement(CalendarPanel, {
              t, week, events: weekEvents,
              onResetFilter: calendarFilter?.size === 0 ? () => setCalendarFilter(null) : undefined,
            })
          : React.createElement(
              'div',
              { className: 'tb-board-wrap' },
              React.createElement(
                'div',
                { className: 'tb-board' },
                state.columns.map(column => {
                  const tasks = visible.filter(task => task.column === column)
                  const total = spaceTasks.filter(task => task.column === column).length
                  return React.createElement(Column, {
                    key: column,
                    column,
                    tasks,
                    total,
                    t,
                    spaceId: activeSpaceId,
                    doneRange: state.doneRange,
                    onDoneRangeChange: setDoneRange,
                  })
                }),
              ),
              spaceTasks.length > 0 && visible.length === 0 && hasNonDone
                ? React.createElement('p', { className: 'tb-none' }, t('Nothing matches this filter.'))
                : null,
            ),
    dialogKind === 'task' && state.dialog
      ? React.createElement(
          Modal,
          { title: t('New task'), onClose: closeDialog, width: 520 },
          React.createElement(AddDialog, {
            t,
            defaultColumn: state.dialog.column,
            tags,
            workspaces: state.workspaces,
            spaceId: activeSpaceId,
          }),
        )
      : null,
    state.dialog && dialogKind === 'space'
      ? React.createElement(
          Modal,
          { title: t('New space'), onClose: closeDialog, width: 440 },
          React.createElement(SpaceDialog, { t }),
        )
      : null,
    dialogKind === 'agent' && state.dialog
      ? React.createElement(
          Modal,
          { title: t('Codex agent'), onClose: closeDialog, width: 560 },
          React.createElement(CodexAgentDialog, { t }),
        )
      : null,
    dialogKind === 'calendar-filter' && React.createElement(CalendarFilterDialog, { t, events: state.events, filter: calendarFilter }),
    dialogKind === 'mac-calendar' && React.createElement(MacCalendarDialog, { t, week }),
    dialogKind === 'event' && state.dialog
      ? React.createElement(EventDialog, {
          key: state.dialog.eventId || `new-${state.dialog.prefill?.date || ''}-${state.dialog.prefill?.start ?? ''}`,
          t,
          activeSpaceId,
          spaceOptions: eventSpaces,
        })
      : null,
    dialogKind === 'event-task' && state.dialog
      ? React.createElement(EventTaskDialog, {
          key: state.dialog.eventId,
          t,
          eventId: state.dialog.eventId,
          activeSpaceId,
          spaceOptions: eventSpaces,
        })
      : null,
    removeSpaceTarget ? React.createElement(RemoveSpaceDialog, { t, space: removeSpaceTarget, count: removeSpaceCount }) : null,
    detailTask ? React.createElement(DetailSheet, { task: detailTask, t, workspaces: state.workspaces }) : null,
    React.createElement(Toast, { toast: state.toast, onClose: () => setState({ toast: null }) }),
  )
}
