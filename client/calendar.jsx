// 日历面板：周视图、日程块、新建/编辑弹窗。
import React from 'react'
import {
  actions,
  closeDialog,
  notify,
  openDetail,
  openEventDialog,
  openEventTaskDialog,
  openNewEventDialog,
  useBoardState,
  setCalendarFilter,
} from './store.js'
import { localeId } from './i18n.js'
import {
  dayNumber,
  daySegments,
  formatClock,
  hourHeightFor,
  layoutDay,
  parseClock,
  snapMinutes,
  todayKey,
  weekDays,
  weekdayLabel,
} from './week.js'
import { Modal } from './ui.jsx'
import { IconExternal, IconPlus, IconSearch, IconTrash } from './icons.jsx'

const HOUR_START = 8
/** 表头高度兜底值；正常情况下用实际 offsetHeight 计算可见网格高度。 */
const HEAD_HEIGHT = 68

function EventBlock({ t, event, segment, hourHeight, column, columns, linked }) {
  const height = ((segment.end - segment.start) / 60) * hourHeight
  const top = (segment.start / 60) * hourHeight
  const endDate = event.endDate || event.date
  const multiDay = endDate !== event.date
  const fullDay = segment.start === 0 && segment.end === 1440
  const compact = height < 44 || (columns > 1 && !multiDay)
  const rangeTitle = `${event.title} · ${event.date} ${formatClock(event.start)} – ${endDate} ${formatClock(event.end)}`

  const onAction = clickEvent => {
    clickEvent.stopPropagation()
    if (linked) openDetail(event.taskId)
    else openEventTaskDialog(event.id)
  }

  return React.createElement(
    'div',
    {
      className: `tb-cal-event ${linked ? 'is-task' : ''} ${compact ? 'is-compact' : ''} ${multiDay ? 'is-multiday' : ''} ${fullDay ? 'is-fullday' : ''} ${segment.continuedBefore ? 'is-continued-before' : ''} ${segment.continuedAfter ? 'is-continued-after' : ''}`,
      style: {
        top: `${top}px`,
        height: `${height}px`,
        left: `calc(${(column / columns) * 100}% + 3px)`,
        width: `calc(${100 / columns}% - 6px)`,
      },
      role: 'button',
      tabIndex: 0,
      title: rangeTitle,
      onClick: clickEvent => {
        clickEvent.stopPropagation()
        openEventDialog(event.id)
      },
      onKeyDown: keyEvent => {
        if (keyEvent.target !== keyEvent.currentTarget) return
        if (keyEvent.key !== 'Enter' && keyEvent.key !== ' ') return
        keyEvent.preventDefault()
        keyEvent.stopPropagation()
        openEventDialog(event.id)
      },
    },
    React.createElement(
      'div',
      { className: 'tb-cal-event-main' },
      React.createElement('div', { className: 'tb-cal-event-title' }, event.title),
      React.createElement('div', { className: 'tb-cal-event-time' }, multiDay ? t('Multi-day') : `${formatClock(segment.start)} – ${formatClock(segment.end)}`),
      linked && !compact
        ? React.createElement('span', { className: 'tb-cal-event-chip' }, `✓ ${t('Linked task')}`)
        : null,
    ),
    React.createElement(
      'button',
      {
        type: 'button',
        className: `tb-cal-event-act ${linked ? 'is-task' : 'is-text'}`,
        title: linked ? t('Open task') : t('Create task'),
        'aria-label': linked ? t('Open task') : t('Create task'),
        onClick: onAction,
      },
      React.createElement(linked ? IconExternal : IconPlus, { size: 10 }),
      linked ? null : React.createElement('span', { className: 'tb-cal-event-act-label' }, t('Task')),
    ),
  )
}

function nowMinutes(now) {
  return now.getHours() * 60 + now.getMinutes()
}

export function CalendarPanel({ t, week, events, onResetFilter }) {
  const state = useBoardState()
  const bodyRef = React.useRef(null)
  const [hourHeight, setHourHeight] = React.useState(48)
  const [now, setNow] = React.useState(() => new Date())
  const topMinuteRef = React.useRef(HOUR_START * 60)
  const initializedRef = React.useRef(false)
  const measuredRef = React.useRef(false)
  const days = React.useMemo(() => (Array.isArray(week) && week.length === 7 ? week : weekDays(week)), [week])
  const today = todayKey(now)

  React.useLayoutEffect(() => {
    const element = bodyRef.current
    if (!element) return undefined
    const measure = () => {
      const head = element.querySelector('.tb-cal-head')
      const headHeight = head?.offsetHeight || HEAD_HEIGHT
      const next = hourHeightFor(element.clientHeight - headHeight)
      measuredRef.current = true
      setHourHeight(current => (Math.abs(current - next) < 0.5 ? current : next))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(timer)
  }, [])

  // 初始滚到 8:00；窗口高度变化后按顶部时间锚回去，翻周不重置。
  React.useLayoutEffect(() => {
    const element = bodyRef.current
    if (!element || !measuredRef.current) return
    const targetMinute = initializedRef.current ? topMinuteRef.current : HOUR_START * 60
    element.scrollTop = (targetMinute / 60) * hourHeight
    topMinuteRef.current = targetMinute
    initializedRef.current = true
  }, [hourHeight])

  const onScroll = React.useCallback(() => {
    const element = bodyRef.current
    if (!element) return
    topMinuteRef.current = Math.max(0, Math.min(1440, (element.scrollTop / hourHeight) * 60))
  }, [hourHeight])

  const layoutFor = day => layoutDay(daySegments(events, day))
  const taskById = React.useMemo(() => new Map(state.tasks.map(task => [task.id, task])), [state.tasks])
  const currentMinutes = nowMinutes(now)

  return React.createElement(
    'div',
    { className: 'tb-cal-wrap' },
    React.createElement(
      'div',
      { className: 'tb-cal' },
      onResetFilter && <div className="tb-cal-filter-empty">
        <span>{t('No calendars selected')}</span>
        <button type="button" className="tb-btn" onClick={onResetFilter}>{t('Show all calendars')}</button>
      </div>,
      React.createElement(
        'div',
        {
          className: 'tb-cal-body',
          ref: bodyRef,
          onScroll,
        },
      React.createElement(
        'div',
        { className: 'tb-cal-head' },
        React.createElement('div', { 'aria-hidden': 'true' }),
        days.map(day =>
          React.createElement(
            'div',
            {
              key: day,
              className: `tb-cal-dayhead ${day === today ? 'is-today' : ''}`,
            },
            React.createElement(
              'span',
              { className: 'tb-cal-wd' },
              day === today ? `${weekdayLabel(day, localeId())} · ${t('Today')}` : weekdayLabel(day, localeId()),
            ),
            React.createElement('span', { className: 'tb-cal-dn' }, dayNumber(day)),
          ),
        ),
      ),
        React.createElement(
          'div',
          {
            className: 'tb-cal-grid',
            style: {
              height: `${24 * hourHeight}px`,
              '--tb-cal-hour': `${hourHeight}px`,
              '--tb-cal-half': `${hourHeight / 2}px`,
            },
          },
          React.createElement(
            'div',
            { className: 'tb-cal-gutter', 'aria-hidden': 'true' },
            Array.from({ length: 25 }, (_, hour) =>
              React.createElement(
                'span',
                {
                  key: hour,
                  className: `tb-cal-hour ${hour === 0 ? 'is-first' : ''} ${hour === 24 ? 'is-last' : ''}`,
                  style: { top: `${hour * hourHeight}px` },
                },
                formatClock(hour * 60),
              ),
            ),
          ),
          days.map(day =>
            React.createElement(
              'div',
              {
                key: day,
                className: `tb-cal-lane ${day === today ? 'is-today' : ''}`,
                onClick: clickEvent => {
                  if (clickEvent.target !== clickEvent.currentTarget) return
                  const rect = clickEvent.currentTarget.getBoundingClientRect()
                  const minutes = snapMinutes(((clickEvent.clientY - rect.top) / hourHeight) * 60)
                  openNewEventDialog({ date: day, start: minutes, end: Math.min(minutes + 60, 1440) })
                },
              },
              day === today
                ? React.createElement('div', {
                    className: 'tb-cal-now',
                    style: { top: `${(currentMinutes / 60) * hourHeight}px` },
                    'aria-hidden': 'true',
                  })
                : null,
              layoutFor(day).map(entry => {
                const segment = entry.event
                return React.createElement(EventBlock, {
                  key: `${segment.event.id}-${day}`,
                  t,
                  event: segment.event,
                  segment,
                  hourHeight,
                  column: entry.column,
                  columns: entry.columns,
                  linked: Boolean(segment.event.taskId && taskById.has(segment.event.taskId)),
                })
              }),
            ),
          ),
        ),
      ),
    ),
  )
}

function initialEventDraft(editing, prefill = {}) {
  const date = editing?.date || prefill.date || todayKey()
  const start = editing ? editing.start : Number.isFinite(prefill.start) ? prefill.start : 9 * 60
  const end = editing ? editing.end : Number.isFinite(prefill.end) ? prefill.end : start + 60
  return {
    title: editing?.title || '',
    note: editing?.note || '',
    date,
    endDate: editing?.endDate || prefill.endDate || date,
    start: formatClock(start),
    end: formatClock(Math.min(end, 1439)),
  }
}

export function EventDialog({ t, spaceOptions = [], activeSpaceId }) {
  const state = useBoardState()
  const dialog = state.dialog
  const editing = dialog?.eventId ? state.events.find(event => event.id === dialog.eventId) : null
  const missing = Boolean(dialog?.eventId && !editing)
  const draft = initialEventDraft(editing, dialog?.prefill)
  const [title, setTitle] = React.useState(draft.title)
  const [note, setNote] = React.useState(draft.note)
  const [date, setDate] = React.useState(draft.date)
  const [endDate, setEndDate] = React.useState(draft.endDate)
  const [start, setStart] = React.useState(draft.start)
  const [end, setEnd] = React.useState(draft.end)
  const [createTask, setCreateTask] = React.useState(false)
  const [spaceId, setSpaceId] = React.useState(activeSpaceId || spaceOptions[0]?.id || '')
  const [error, setError] = React.useState('')
  const [busy, setBusy] = React.useState(false)
  const [confirming, setConfirming] = React.useState(false)

  if (missing) {
    return React.createElement(
      Modal,
      { title: t('Event'), onClose: closeDialog, width: 420 },
      React.createElement('p', { className: 'tb-hint' }, t('Event not found.')),
    )
  }

  const linkedTask = editing?.taskId ? state.tasks.find(task => task.id === editing.taskId) : null
  const selectedSpace = spaceOptions.find(entry => entry.id === spaceId) || spaceOptions[0] || null
  const spaceLabel = selectedSpace?.label || t('Default space')
  const spaceField = React.createElement(
    'label',
    { className: 'tb-field tb-event-space' },
    React.createElement('span', null, t('Space')),
    React.createElement(
      'select',
      { value: spaceId, disabled: busy, onChange: changeEvent => setSpaceId(changeEvent.target.value) },
      spaceOptions.map(entry => React.createElement('option', { key: entry.id, value: entry.id }, entry.label)),
    ),
  )

  const submit = async formEvent => {
    formEvent.preventDefault()
    if (busy) return
    if (!title.trim()) {
      setError(t('Event title is required.'))
      return
    }
    const startMinute = parseClock(start)
    const endMinute = parseClock(end)
    if (!date || !endDate || startMinute === null || endMinute === null) {
      setError(t('End must be after start.'))
      return
    }
    if (endDate < date || (endDate === date && endMinute <= startMinute)) {
      setError(t('End must be after start.'))
      return
    }
    if (createTask && !editing && !spaceId) {
      setError(t('Choose a space for the task.'))
      return
    }
    setError('')
    setBusy(true)
    const payload = { title, note, date, endDate, start: startMinute, end: endMinute }
    const result = editing
      ? await actions.updateEvent(editing.id, payload)
      : await actions.addEvent(createTask ? { ...payload, createTask: true, spaceId } : payload)
    setBusy(false)
    if (!result) return
    closeDialog()
    if (result.task) notify(t('Task created from event'))
    else notify(t(editing ? 'Event updated' : 'Event created'))
  }

  const remove = async () => {
    if (busy) return
    setBusy(true)
    const result = await actions.removeEvent(editing.id)
    setBusy(false)
    if (!result) return
    closeDialog()
    notify(t('Event deleted'))
  }

  const linkTask = async () => {
    if (busy) return
    if (!spaceId) {
      setError(t('Choose a space for the task.'))
      return
    }
    setError('')
    setBusy(true)
    const result = await actions.eventToTask(editing.id, spaceId)
    setBusy(false)
    if (result) notify(t('Task created from event'))
  }

  const openTask = () => {
    if (!linkedTask) return
    closeDialog()
    openDetail(linkedTask.id)
  }

  const footer = confirming
    ? React.createElement(
        React.Fragment,
        null,
        React.createElement('span', { className: 'tb-hint' }, t('Delete this event?')),
        React.createElement('span', { className: 'tb-spacer' }),
        React.createElement('button', { type: 'button', className: 'tb-btn', onClick: () => setConfirming(false) }, t('Cancel')),
        React.createElement(
          'button',
          { type: 'button', className: 'tb-btn is-danger is-armed', disabled: busy, onClick: remove },
          t('Delete'),
        ),
      )
    : React.createElement(
        React.Fragment,
        null,
        React.createElement('button', { type: 'button', className: 'tb-btn', onClick: closeDialog }, t('Cancel')),
        React.createElement('span', { className: 'tb-spacer' }),
        editing
          ? React.createElement(
              'button',
              { type: 'button', className: 'tb-btn is-danger', onClick: () => setConfirming(true) },
              React.createElement(IconTrash, { size: 13 }),
              t('Delete event'),
            )
          : null,
        React.createElement(
          'button',
          { type: 'submit', className: 'tb-btn is-primary', disabled: busy || !title.trim() },
          editing ? t('Save') : t('Create event'),
        ),
      )

  return React.createElement(
    Modal,
    { title: editing ? t('Edit event') : t('New event'), onClose: closeDialog, width: 540 },
    React.createElement(
      'form',
      { className: 'tb-form', onSubmit: submit },
      React.createElement(
        'label',
        { className: 'tb-field' },
        React.createElement('span', null, t('Event title')),
        React.createElement('input', {
          value: title,
          required: true,
          maxLength: 200,
          autoFocus: true,
          placeholder: t('What is this about?'),
          onChange: changeEvent => setTitle(changeEvent.target.value),
        }),
      ),
      React.createElement(
        'div',
        { className: 'tb-field-row' },
        React.createElement(
          'label',
          { className: 'tb-field' },
          React.createElement('span', null, t('Date')),
          React.createElement('input', {
            type: 'date',
            value: date,
            required: true,
            onChange: changeEvent => setDate(changeEvent.target.value),
          }),
        ),
        React.createElement(
          'label',
          { className: 'tb-field' },
          React.createElement('span', null, t('End date')),
          React.createElement('input', {
            type: 'date',
            value: endDate,
            required: true,
            onChange: changeEvent => setEndDate(changeEvent.target.value),
          }),
        ),
      ),
      React.createElement(
        'div',
        { className: 'tb-field-row' },
        React.createElement(
          'label',
          { className: 'tb-field' },
          React.createElement('span', null, t('Start time')),
          React.createElement('input', {
            type: 'time',
            value: start,
            required: true,
            step: 1800,
            onChange: changeEvent => setStart(changeEvent.target.value),
          }),
        ),
        React.createElement(
          'label',
          { className: 'tb-field' },
          React.createElement('span', null, t('End time')),
          React.createElement('input', {
            type: 'time',
            value: end,
            required: true,
            step: 1800,
            onChange: changeEvent => setEnd(changeEvent.target.value),
          }),
        ),
      ),
      React.createElement(
        'label',
        { className: 'tb-field tb-note-field' },
        React.createElement('span', null, t('Notes')),
        React.createElement('textarea', {
          rows: 4,
          maxLength: 20000,
          value: note,
          placeholder: t('Any details for this event.'),
          onChange: changeEvent => setNote(changeEvent.target.value),
        }),
      ),
      editing
        ? linkedTask
          ? React.createElement(
              'div',
              { className: 'tb-event-link' },
              React.createElement('span', { className: 'tb-event-link-label' }, t('Linked task')),
              React.createElement('b', { className: 'tb-event-link-title' }, linkedTask.title),
              React.createElement(
                'button',
                { type: 'button', className: 'tb-btn', onClick: openTask },
                t('Open task'),
              ),
            )
          : React.createElement(
              React.Fragment,
              null,
              React.createElement(
                'div',
                { className: 'tb-event-task' },
                spaceField,
                React.createElement(
                  'button',
                  { type: 'button', className: 'tb-btn', disabled: busy, onClick: linkTask },
                  React.createElement(IconPlus, { size: 13 }),
                  t('Create task'),
                ),
              ),
              React.createElement('p', { className: 'tb-hint' }, t('The task is added to the todo column of {space}.', { space: spaceLabel })),
            )
        : React.createElement(
            React.Fragment,
            null,
            React.createElement(
              'label',
              { className: 'tb-check' },
              React.createElement('input', {
                type: 'checkbox',
                checked: createTask,
                onChange: changeEvent => setCreateTask(changeEvent.target.checked),
              }),
              React.createElement('span', null, t('Create a task as well')),
            ),
            createTask
              ? React.createElement(
                  'div',
                  { className: 'tb-event-task' },
                  spaceField,
                  React.createElement('p', { className: 'tb-hint' }, t('The task is added to the todo column of {space}.', { space: spaceLabel })),
                )
              : null,
          ),
      error ? React.createElement('p', { className: 'tb-error' }, error) : null,
      React.createElement('div', { className: 'tb-dialog-foot' }, footer),
    ),
  )
}

/** 从日程建任务：只选空间，不碰日程字段。 */
export function EventTaskDialog({ t, eventId, spaceOptions = [], activeSpaceId }) {
  const state = useBoardState()
  const event = eventId ? state.events.find(entry => entry.id === eventId) : null
  const [spaceId, setSpaceId] = React.useState(activeSpaceId || spaceOptions[0]?.id || '')
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState('')

  if (!event) {
    return React.createElement(
      Modal,
      { title: t('Create task'), onClose: closeDialog, width: 420 },
      React.createElement('p', { className: 'tb-hint' }, t('Event not found.')),
    )
  }

  const selectedSpace = spaceOptions.find(entry => entry.id === spaceId) || spaceOptions[0] || null
  const spaceLabel = selectedSpace?.label || t('Default space')
  const endDate = event.endDate || event.date
  const range = `${event.date} ${formatClock(event.start)} – ${endDate === event.date ? '' : `${endDate} `}${formatClock(event.end)}`

  const submit = async formEvent => {
    formEvent.preventDefault()
    if (busy) return
    if (!spaceId) {
      setError(t('Choose a space for the task.'))
      return
    }
    setError('')
    setBusy(true)
    const result = await actions.eventToTask(event.id, spaceId)
    setBusy(false)
    if (!result) return
    closeDialog()
    notify(t('Task created from event'))
  }

  return React.createElement(
    Modal,
    { title: t('Create task'), onClose: closeDialog, width: 440 },
    React.createElement(
      'form',
      { className: 'tb-form', onSubmit: submit },
      React.createElement(
        'div',
        { className: 'tb-event-task-summary' },
        React.createElement('b', { className: 'tb-event-task-name' }, event.title),
        React.createElement('span', { className: 'tb-hint' }, range),
      ),
      React.createElement(
        'label',
        { className: 'tb-field tb-event-space' },
        React.createElement('span', null, t('Space')),
        React.createElement(
          'select',
          { value: spaceId, disabled: busy, onChange: changeEvent => setSpaceId(changeEvent.target.value) },
          spaceOptions.map(entry => React.createElement('option', { key: entry.id, value: entry.id }, entry.label)),
        ),
      ),
      React.createElement('p', { className: 'tb-hint' }, t('The task is added to the todo column of {space}.', { space: spaceLabel })),
      error ? React.createElement('p', { className: 'tb-error' }, error) : null,
      React.createElement(
        'div',
        { className: 'tb-dialog-foot' },
        React.createElement('button', { type: 'button', className: 'tb-btn', onClick: closeDialog }, t('Cancel')),
        React.createElement('span', { className: 'tb-spacer' }),
        React.createElement(
          'button',
          { type: 'submit', className: 'tb-btn is-primary', disabled: busy || !spaceId },
          t('Create task'),
        ),
      ),
    ),
  )
}

export function calendarSourceKey(event) {
  return event.macSource?.calendarId ? `mac:${event.macSource.calendarId}` : 'board'
}

function CalendarChoices({ t, options, selected, onSelect, single = false }) {
  const [query, setQuery] = React.useState('')
  const group = React.useId()
  const repeated = new Map()
  for (const { name } of options) repeated.set(name, (repeated.get(name) || 0) + 1)
  const matches = options.filter(option => option.name.toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <div className="tb-cal-form">
      <div className="tb-cal-search">
        <IconSearch size={16} />
        <input type="search" aria-label={t('Search calendars')} placeholder={t('Search calendars')}
          value={query} onChange={event => setQuery(event.target.value)} />
      </div>
      <div className="tb-cal-choices" role="group" aria-label={t('Calendars')}>
        {matches.map(({ id, name, hint }) => (
          <label key={id} className={selected.has(id) ? 'is-selected' : undefined}>
            <input type={single ? 'radio' : 'checkbox'} name={group}
              checked={selected.has(id)} onChange={event => onSelect(id, event.target.checked)} />
            <span>{name}{repeated.get(name) > 1 && <small>{hint || id}</small>}</span>
          </label>
        ))}
        {!matches.length && <p>{t('No calendars found')}</p>}
      </div>
    </div>
  )
}

export function CalendarFilterDialog({ t, events, filter }) {
  const sources = new Map()
  for (const event of events) {
    if (!event.macSource?.calendarId) continue
    const id = calendarSourceKey(event)
    const previous = sources.get(id)
    if (previous && previous.createdAt >= event.createdAt) continue
    const { name, calendarId } = event.macSource
    sources.set(id, { id, name: name || calendarId, hint: calendarId, createdAt: event.createdAt })
  }
  const options = [{ id: 'board', name: t('Board events'), hint: t('Local calendar') },
    ...[...sources.values()].sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id))]
  const selected = filter ?? new Set(options.map(option => option.id))
  function change(id, checked) {
    const next = new Set(selected)
    if (checked) next.add(id)
    else next.delete(id)
    setCalendarFilter([...next])
  }
  return (
    <Modal title={t('Show calendars')} onClose={closeDialog} width={440}
      footer={<div className="tb-cal-filter-footer">
        <span className="tb-cal-selected-count">{t('{n} calendars selected', { n: options.filter(option => selected.has(option.id)).length })}</span>
        <div className="tb-cal-footer-actions">
          <button type="button" className="tb-btn" onClick={() => setCalendarFilter(null)}>{t('Show all calendars')}</button>
          <button type="button" className="tb-primary" onClick={closeDialog}>{t('Done selecting')}</button>
        </div>
      </div>}>
      <CalendarChoices t={t} options={options} selected={selected} onSelect={change} />
    </Modal>
  )
}

function TransferDetails({ t, entries }) {
  if (!entries.length) return null
  return <ul className="tb-cal-results">
    {entries.map(({ title, reason }, index) => <li key={index}>
      {title && <strong>{title} </strong>}{t(reason)}
    </li>)}
  </ul>
}

export function MacCalendarDialog({ t, week }) {
  const [range, setRange] = React.useState({ from: week[0], to: week[6] })
  const [mode, setMode] = React.useState('import')
  const [ids, setIds] = React.useState([])
  const [calendars, setCalendars] = React.useState(null)
  const [busy, setBusy] = React.useState(true)
  const [error, setError] = React.useState('')
  const [preview, setPreview] = React.useState(null)
  const [result, setResult] = React.useState(null)
  const directionGroup = React.useId()

  const load = React.useCallback(async (authorize = false) => {
    setBusy(true)
    setError('')
    if (authorize) {
      const permission = await actions.macCalendarAuthorize()
      if (!permission?.ok) {
        setError(permission?.error || 'Calendar authorization request failed')
        setBusy(false)
        return
      }
    }
    const response = await actions.macCalendarList()
    if (response?.ok) setCalendars(response.calendars)
    else {
      setCalendars(null)
      setError(response?.error || 'Calendar is unavailable')
    }
    setBusy(false)
  }, [])
  React.useEffect(() => { void load() }, [load])

  const needsPermission = error === 'Calendar permission needed'
  const options = (calendars ?? []).filter(calendar => mode === 'import' || calendar.writable)
  function clearPreview() {
    setPreview(null)
    setResult(null)
    setError('')
  }
  async function transfer(confirm) {
    setBusy(true)
    setError('')
    setResult(null)
    const payload = { ...range, mode, ids }
    const response = confirm
      ? await actions.macCalendarConfirm({ ...payload, token: preview.token })
      : await actions.macCalendarPreview(payload)
    if (response?.ok) {
      if (confirm) setResult(response)
      setPreview(confirm ? null : response)
    } else {
      setPreview(null)
      if (['Calendar permission needed', 'Calendar write-only access', 'Calendar access denied', 'Calendar access restricted'].includes(response?.error)) {
        setCalendars(null)
      }
      setError(response?.error || 'Calendar is unavailable')
    }
    setBusy(false)
  }

  return (
    <Modal title={t('Import / export')} onClose={busy && preview ? () => {} : closeDialog} width={560}
      footer={<>
        <span className="tb-spacer" />
        {needsPermission && <button type="button" className="tb-primary" disabled={busy} onClick={() => load(true)}>
          {t('Connect Mac calendar')}
        </button>}
        {!calendars && error && !needsPermission && <button type="button" className="tb-btn" onClick={() => load()}>
          {t('Check calendar again')}
        </button>}
        {calendars && <button type="button" className="tb-primary"
          disabled={busy || !ids.length || !range.from || !range.to || Boolean(preview && !preview.count)}
          onClick={() => transfer(Boolean(preview))}>
          {t(preview ? (mode === 'import' ? 'Confirm import' : 'Confirm export') : 'Preview transfer')}
        </button>}
      </>}>
      <div className="tb-cal-form" aria-busy={busy}>
        {calendars && <fieldset disabled={busy}>
          <div className="tb-cal-direction" role="radiogroup" aria-label={t('Transfer direction')}>
            {[['import', 'Import from Mac'], ['export', 'Export to Mac']].map(([value, label]) =>
              <label key={value}>
                <input type="radio" name={directionGroup} checked={mode === value}
                  onChange={() => { setMode(value); setIds([]); clearPreview() }} />
                <span>{t(label)}</span>
              </label>
            )}
          </div>
          <p className="tb-cal-help">{t('Manual calendar transfer details')}</p>
          <div className="tb-cal-date-range">
            {[['from', 'Start date'], ['to', 'End date']].map(([field, label]) =>
              <label key={field}>{t(label)}
                <input type="date" value={range[field]}
                  onChange={event => { setRange({ ...range, [field]: event.target.value }); clearPreview() }} />
              </label>
            )}
          </div>
          <CalendarChoices key={mode} t={t} options={options} selected={new Set(ids)} single={mode === 'export'}
            onSelect={(id, checked) => {
              setIds(mode === 'export' ? [id] : checked ? [...ids, id] : ids.filter(value => value !== id))
              clearPreview()
            }} />
          {mode === 'export' && !options.length && <p>{t('No writable calendar')}</p>}
        </fieldset>}
        {busy && <p role="status" className="tb-cal-notice">{t('Reading calendar…')}</p>}
        {error && <p role={needsPermission ? 'status' : 'alert'} className={`tb-cal-notice ${needsPermission ? '' : 'is-error'}`}>{t(error)}</p>}
        {preview && <div className="tb-cal-summary" aria-live="polite">
          <p>{t('{n} ready, {skipped} skipped', { n: preview.count, skipped: preview.skipped.length })}</p>
          <TransferDetails t={t} entries={[...preview.warnings, ...preview.skipped]} />
        </div>}
        {result && <div className="tb-cal-summary" aria-live="polite">
          <p>{t('{n} added, {skipped} skipped, {failed} failed', {
            n: result.added, skipped: result.skipped.length, failed: result.failed.length,
          })}</p>
          <TransferDetails t={t} entries={[...result.failed, ...result.skipped]} />
        </div>}
      </div>
    </Modal>
  )
}
