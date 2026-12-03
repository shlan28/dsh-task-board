// 面板状态：Host 看板快照的本地镜像 + 只属于界面的筛选、弹窗和提示。
import React from 'react'

const BASE = '/task-board'
const COLUMNS = ['todo', 'doing', 'review', 'done']
export const DEFAULT_SPACE_ID = 'default'

/** 视图偏好是界面状态，不进 board.json；刷新/重开面板沿用上次选择。 */
const VIEW_KEY = 'task-board:view'
const CALENDAR_FILTER_KEY = 'task-board:calendar-filter'

function readCalendarFilter() {
  try {
    const filter = JSON.parse(localStorage.getItem(CALENDAR_FILTER_KEY))
    return Array.isArray(filter) && filter.every(id => typeof id === 'string') ? filter : null
  } catch {
    return null
  }
}

export function setCalendarFilter(filter) {
  try {
    localStorage.setItem(CALENDAR_FILTER_KEY, JSON.stringify(filter))
  } catch {
    // Storage can be disabled by the browser.
  }
  setState({ calendarFilter: filter })
}

function readView() {
  try {
    return localStorage.getItem(VIEW_KEY) === 'calendar' ? 'calendar' : 'board'
  } catch {
    return 'board'
  }
}

let snapshot = {
  tasks: [],
  events: [],
  macCalendarAvailable: false,
  calendarFilter: readCalendarFilter(),
  columns: COLUMNS,
  revision: -1,
  stamp: '',
  loaded: false,
  error: null,
  view: readView(),
  filter: 'all',
  query: '',
  doneRange: '7d',
  dialog: null,
  detailId: null,
  toast: null,
  dragging: null,
  spaces: [],
  activeSpaceId: '',
  spacesRevision: '',
  workspaces: [],
  defaultWorkspacePath: '',
  workspacesRevision: '',
  agent: null,
  agentRevision: '',
}

const listeners = new Set()

export function getSnapshot() {
  return snapshot
}

export function setState(patch) {
  snapshot = { ...snapshot, ...(typeof patch === 'function' ? patch(snapshot) : patch) }
  listeners.forEach(listener => listener())
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useBoardState() {
  return React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}

async function request(path, init) {
  const response = await fetch(BASE + path, {
    cache: 'no-store',
    ...init,
    headers: { ...(init?.body ? { 'content-type': 'application/json' } : {}), ...(init?.headers || {}) },
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data?.error || `HTTP ${response.status}`)
  return data
}

/** 说明图片上限，和 src/media.js 的 IMAGE_MAX_BYTES 保持一致。 */
export const IMAGE_MAX_BYTES = 8 * 1024 * 1024

/** 上传一张说明图片：原始字节 POST，返回 { url, name, mime, bytes }。 */
export async function uploadImage(file) {
  const response = await fetch(BASE + '/image', { method: 'POST', cache: 'no-store', body: file })
  const data = await response.json().catch(() => ({}))
  if (!response.ok || !data?.url) throw new Error(data?.error || `HTTP ${response.status}`)
  return data
}

export function notify(text, { error = false } = {}) {
  setState({ toast: { text, error, key: Date.now() } })
}

export async function refresh() {
  try {
    const data = await request('/state')
    const revision = data?.revision ?? 0
    const stamp = `${revision}:${data?.schedulesRevision ?? ''}:${data?.workspacesRevision ?? ''}:${data?.spacesRevision ?? ''}:${data?.agentRevision ?? ''}`
    if (snapshot.loaded && stamp === snapshot.stamp && !snapshot.error) return true
    setState({
      tasks: Array.isArray(data?.tasks) ? data.tasks : [],
      events: Array.isArray(data?.events) ? data.events : [],
      macCalendarAvailable: data?.macCalendarAvailable === true,
      columns: Array.isArray(data?.columns) && data.columns.length ? data.columns : COLUMNS,
      spaces: Array.isArray(data?.spaces) ? data.spaces : [],
      activeSpaceId: typeof data?.activeSpaceId === 'string' ? data.activeSpaceId : '',
      spacesRevision: typeof data?.spacesRevision === 'string' ? data.spacesRevision : '',
      workspaces: Array.isArray(data?.workspaces) ? data.workspaces : [],
      defaultWorkspacePath: typeof data?.defaultWorkspacePath === 'string' ? data.defaultWorkspacePath : '',
      workspacesRevision: typeof data?.workspacesRevision === 'string' ? data.workspacesRevision : '',
      agent: data?.agent ?? null,
      agentRevision: typeof data?.agentRevision === 'string' ? data.agentRevision : '',
      revision,
      stamp,
      loaded: true,
      error: null,
    })
    return true
  } catch (error) {
    setState({ loaded: true, error: error?.message || String(error) })
    return false
  }
}

/** 执行一个看板操作；失败时提示并返回 null（soft 时把失败结果也返回给调用方）。 */
export async function act(op, payload = {}, { soft = false } = {}) {
  try {
    const data = await request('/op', { method: 'POST', body: JSON.stringify({ op, ...payload }) })
    if (data?.state) {
      const revision = data.state.revision ?? snapshot.revision
      setState({
        tasks: Array.isArray(data.state.tasks) ? data.state.tasks : snapshot.tasks,
        events: Array.isArray(data.state.events) ? data.state.events : snapshot.events,
        macCalendarAvailable: data.state.macCalendarAvailable === true,
        spaces: Array.isArray(data.state.spaces) ? data.state.spaces : snapshot.spaces,
        activeSpaceId:
          typeof data.state.activeSpaceId === 'string' ? data.state.activeSpaceId : snapshot.activeSpaceId,
        spacesRevision:
          typeof data.state.spacesRevision === 'string' ? data.state.spacesRevision : snapshot.spacesRevision,
        workspaces: Array.isArray(data.state.workspaces) ? data.state.workspaces : snapshot.workspaces,
        defaultWorkspacePath:
          typeof data.state.defaultWorkspacePath === 'string' ? data.state.defaultWorkspacePath : snapshot.defaultWorkspacePath,
        workspacesRevision:
          typeof data.state.workspacesRevision === 'string' ? data.state.workspacesRevision : snapshot.workspacesRevision,
        agent: data.state.agent ?? snapshot.agent,
        agentRevision:
          typeof data.state.agentRevision === 'string' ? data.state.agentRevision : snapshot.agentRevision,
        revision,
        stamp: `${revision}:${data.state.schedulesRevision ?? ''}:${data.state.workspacesRevision ?? ''}:${data.state.spacesRevision ?? ''}:${data.state.agentRevision ?? ''}`,
        loaded: true,
        error: null,
      })
    }
    if (!data?.ok) {
      if (soft) return data
      throw new Error(data?.error || '操作失败')
    }
    return data
  } catch (error) {
    notify(error?.message || String(error), { error: true })
    return null
  }
}

export const actions = {
  macCalendarAuthorize: () => act('macCalendarAuthorize', {}, { soft: true }),
  macCalendarList: () => act('macCalendarList', {}, { soft: true }),
  macCalendarPreview: payload => act('macCalendarPreview', payload, { soft: true }),
  macCalendarConfirm: payload => act('macCalendarConfirm', payload, { soft: true }),
  add: payload => act('add', payload),
  update: (id, patch) => act('update', { id, ...patch }),
  move: (id, column) => act('move', { id, column }),
  reorder: (id, targetId, position = 'before') => act('reorder', { id, targetId: targetId || null, position }),
  dispatch: id => act('dispatch', { id }),
  stop: id => act('stop', { id }),
  accept: id => act('accept', { id }),
  remove: id => act('remove', { id }),
  addEvent: payload => act('addEvent', payload),
  updateEvent: (id, patch) => act('updateEvent', { id, ...patch }),
  removeEvent: id => act('removeEvent', { id }),
  eventToTask: (id, spaceId) => act('eventToTask', { id, ...(spaceId ? { spaceId } : {}) }),
  clearDone: spaceId => act('clearDone', spaceId ? { spaceId } : {}),
  startQueue: spaceId => act('startQueue', spaceId ? { spaceId } : {}),
  stopQueue: spaceId => act('stopQueue', spaceId ? { spaceId } : {}),
  addSpace: name => act('addSpace', { name }),
  removeSpace: id => act('removeSpace', { id }),
  selectSpace: id => act('selectSpace', { id }),
  detectAgent: () => act('agentDetect', {}, { soft: true }),
  testAgent: () => act('agentTest', {}, { soft: true }),
  saveAgent: config => act('agentSave', { config }, { soft: true }),
}

/** 切换任务看板 / 日历；只改客户端视图偏好。 */
export function setView(view) {
  const next = view === 'calendar' ? 'calendar' : 'board'
  if (snapshot.view === next) return
  setState({ view: next })
  try {
    localStorage.setItem(VIEW_KEY, next)
  } catch {
    // 无 localStorage（隐私模式等）时只保留内存状态
  }
}

/** 切换空间时收起详情抽屉，避免看着别的空间里的卡。 */
export async function selectSpace(id) {
  if (!id || snapshot.activeSpaceId === id) return null
  setState({ detailId: null })
  return actions.selectSpace(id)
}

export function setFilter(filter) {
  setState({ filter })
}

export function setQuery(query) {
  setState({ query })
}

/** 已完成列的日期范围：只影响展示，不删数据。 */
export function setDoneRange(doneRange) {
  setState({ doneRange })
}

export function openAddDialog(column = 'todo') {
  setState({ dialog: { kind: 'task', column } })
}

/** 新建日程；prefill 里带 date/start/end 时由点空白格传入。 */
export function openNewEventDialog(prefill = {}) {
  setState({ dialog: { kind: 'event', eventId: null, prefill } })
}

export function openEventDialog(eventId) {
  setState({ dialog: { kind: 'event', eventId } })
}

/** 从日程建任务：只选空间的小弹窗，不打开日程编辑。 */
export function openEventTaskDialog(eventId) {
  setState({ dialog: { kind: 'event-task', eventId } })
}

export function openSpaceDialog() {
  setState({ dialog: { kind: 'space' } })
}

export function openRemoveSpaceDialog(id) {
  setState({ dialog: { kind: 'remove-space', id } })
}

export function openAgentDialog() {
  setState({ dialog: { kind: 'agent' } })
}

export function closeDialog() {
  setState({ dialog: null })
}

export function openDetail(id) {
  setState({ detailId: id })
}

export function closeDetail() {
  setState({ detailId: null })
}
