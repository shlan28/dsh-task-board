// 任务看板 host 半片：/task-board/* 接口、会话派发、进度折叠与 task_board 工具。
import { createReadStream } from 'node:fs'
import { realpath, stat } from 'node:fs/promises'
import { homedir } from 'node:os'
import { basename, isAbsolute, join } from 'node:path'
import { Board, COLUMNS, DEFAULT_SPACE_ID, EXECUTORS, normalizeClock, noteOverflow } from './board.js'
import { CodexAgent } from './codex.js'
import { IMAGE_MAX_BYTES, pruneImages, readImage, saveImageBuffer } from './media.js'
import { createCalendarTransfer } from './mac-calendar.js'
import { RruleError, nextOccurrence } from './rrule.js'

const MAX_JSON = 1_000_000
const PANEL_PATH = '/task-board'
const WEEKDAY_SHORT = { Sun: 'SU', Mon: 'MO', Tue: 'TU', Wed: 'WE', Thu: 'TH', Fri: 'FR', Sat: 'SA' }
const WEEKDAY_ORDER = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU']
const WEEKDAY_SET = new Set(WEEKDAY_ORDER)

function dshHome() {
  return process.env.DSH_HOME || join(homedir(), '.dsh')
}

function json(res, status, body) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.end(JSON.stringify(body))
}

async function readJson(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_JSON) throw Object.assign(new Error('请求内容太大'), { status: 413 })
    chunks.push(chunk)
  }
  if (!chunks.length) return {}
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    throw Object.assign(new Error('请求不是有效的 JSON'), { status: 400 })
  }
}

/** 读原始字节（图片上传用），超过 limit 时拒绝而不是截断。 */
async function readBuffer(req, limit) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > limit) {
      throw Object.assign(new Error(`图片最大 ${Math.round(limit / 1024 / 1024)} MB`), { status: 413 })
    }
    chunks.push(chunk)
  }
  return Buffer.concat(chunks)
}

/**
 * /task-board/image 的两个接口：POST 上传原始字节，GET/HEAD 按文件名读回。
 * 返回 true 表示这个请求已经被图片路由处理掉，交给调用方提前结束。
 */
export async function handleImage(root, req, res, route) {
  if (route === '/image' && req.method === 'POST') {
    // 上传是写操作，和面板其他写接口一样拒绝跨站请求。
    const site = req.headers['sec-fetch-site']
    if (site && site !== 'same-origin' && site !== 'none') {
      json(res, 403, { error: '拒绝跨站请求' })
      return true
    }
    const buffer = await readBuffer(req, IMAGE_MAX_BYTES)
    const saved = await saveImageBuffer(root, buffer)
    json(res, 200, { ok: true, ...saved })
    return true
  }
  if ((req.method === 'GET' || req.method === 'HEAD') && route.startsWith('/image/')) {
    let name = ''
    try {
      name = decodeURIComponent(route.slice('/image/'.length))
    } catch {
      name = ''
    }
    const image = await readImage(root, name)
    if (!image) {
      json(res, 404, { error: '图片不存在' })
      return true
    }
    res.statusCode = 200
    res.setHeader('content-type', image.mime)
    res.setHeader('content-length', String(image.size))
    // 文件名带随机段、内容不会变，可以长时间缓存；图片来自本机会话，按私有缓存处理。
    res.setHeader('cache-control', 'private, max-age=31536000, immutable')
    res.setHeader('x-content-type-options', 'nosniff')
    if (req.method === 'HEAD') {
      res.end()
      return true
    }
    const stream = createReadStream(image.file)
    stream.on('error', () => res.destroy?.())
    stream.pipe(res)
    return true
  }
  return false
}

function rejectionOf(ctx, req) {
  const connection = ctx.get('connection')
  if (typeof connection?.requestRejection !== 'function') return 403
  return connection.requestRejection({ headers: req.headers })
}

const messageOf = error => {
  const message = error?.message ?? error
  return typeof message === 'string' && message ? message : '未知错误'
}

/** 派发到会话时给执行者的提示词。 */
export function buildPrompt(task) {
  const lines = [
    '【任务看板】你领到了一张任务卡，请立刻开始执行，不要只给建议。',
    '',
    `任务：${task.title}`,
    `说明：${task.note || '（无）'}`,
    `标签：${task.tag || '（无）'}`,
  ]
  lines.push(
    '',
    '要求：',
    '1. 直接动手：需要文件、命令或检索时就用相应工具。',
    '2. 只处理这张卡的范围，不要顺手改动无关内容。',
    '3. 完成后用 3-5 句话总结：做了什么、产出在哪里、验证结果、遗留风险。',
    '4. 不要调用 task_board 修改这张卡：进度和最终结论会由看板自动记录。',
    '5. 如果被阻塞，说明阻塞原因和已经尝试过的办法。',
  )
  return lines.join('\n')
}

/** 校验时区名；不可用时退回宿主时区。 */
export function resolveTimeZone(value, fallback) {
  const zone = typeof value === 'string' ? value.trim() : ''
  if (zone) {
    try {
      new Intl.DateTimeFormat('en-US', { timeZone: zone })
      return zone
    } catch {
      // 无效时区，继续用兜底值
    }
  }
  if (fallback) {
    try {
      new Intl.DateTimeFormat('en-US', { timeZone: fallback })
      return fallback
    } catch {
      // 同上
    }
  }
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
  } catch {
    return 'UTC'
  }
}

/** 某个时区里今天是周几，返回 RRULE 用的两位代码。 */
function weekdayIn(zone) {
  try {
    const label = new Intl.DateTimeFormat('en-US', { timeZone: zone, weekday: 'short' }).format(new Date())
    return WEEKDAY_SHORT[label] || 'MO'
  } catch {
    return 'MO'
  }
}

function normalizeWeekdayList(value) {
  if (!Array.isArray(value)) return []
  const picked = new Set()
  for (const entry of value) {
    const name = typeof entry === 'string' ? entry.trim().toUpperCase() : ''
    if (WEEKDAY_SET.has(name)) picked.add(name)
  }
  return WEEKDAY_ORDER.filter(day => picked.has(day))
}

/**
 * 把界面/工具里的重复设置编成 RRULE：锚点固定在 2026-01-01，只借用它的时钟时间。
 * 传入了完整的 RRULE 文本则原样使用。
 */
export function buildRrule(input, fallbackZone) {
  if (typeof input?.rrule === 'string' && /^DTSTART/m.test(input.rrule) && /RRULE:/i.test(input.rrule)) {
    return { rrule: input.rrule.trim(), frequency: 'custom', time: '09:00', weekdays: [], timeZone: '' }
  }
  const frequency = input?.frequency === 'hourly' || input?.frequency === 'weekly' ? input.frequency : 'daily'
  const time = normalizeClock(input?.time) || '09:00'
  const [hour, minute] = time.split(':')
  const timeZone = resolveTimeZone(input?.timeZone, fallbackZone)
  const anchor = `DTSTART;TZID=${timeZone}:20260101T${hour}${minute}00`
  if (frequency === 'hourly') {
    return { rrule: `${anchor}\nRRULE:FREQ=HOURLY`, frequency, time, weekdays: [], timeZone }
  }
  if (frequency === 'weekly') {
    const weekdays = normalizeWeekdayList(input?.weekdays)
    const days = weekdays.length ? weekdays : [weekdayIn(timeZone)]
    return { rrule: `${anchor}\nRRULE:FREQ=WEEKLY;BYDAY=${days.join(',')}`, frequency, time, weekdays: days, timeZone }
  }
  return { rrule: `${anchor}\nRRULE:FREQ=DAILY`, frequency, time, weekdays: [], timeZone }
}

export const name = 'task-board'

export const inject = ['webServer']

export function apply(ctx) {
  const board = new Board(join(dshHome(), 'task-board'), { log: (...args) => ctx.logger?.warn?.(...args) })
  const calendarTransfer = createCalendarTransfer(board)
  const log = (...args) => ctx.logger?.warn?.(...args)
  let ticking = false
  let queueBusy = false

  const boardRoot = join(dshHome(), 'task-board')
  const codex = new CodexAgent({
    root: boardRoot,
    log,
    board,
    buildPrompt: task => buildPrompt(task),
    workDirFor: task => workspaceOf(task)?.path || boardDirectory(),
    onTaskFinished: () => {
      void queueTick()
    },
  })
  const ready = Promise.all([board.load(), codex.load()]).then(() => undefined)
  const inflight = new Set()

  /** 空间展示名：默认空间没有存名字，统一用中文名给工具和日志用。 */
  const spaceLabel = space => (space?.id === DEFAULT_SPACE_ID ? '默认空间' : space?.name || '')
  const spaceBy = selector => board.space(typeof selector === 'string' ? selector : '')

  /** 从日程建一张待办卡（标题/说明复制，落当前或指定空间）。 */
  const createTaskFromEvent = (event, space) =>
    board.add(
      { title: event.title, note: event.note, column: 'todo', spaceId: space.id },
      { source: 'board' },
    )

  const sessionController = () => ctx.get('sessionController')

  /** 宿主注册的工作区；服务缺席时返回空列表，功能降级为默认目录。 */
  function registeredWorkspaces() {
    try {
      const rows = ctx.get('workspaceRegistry')?.list?.() ?? []
      return rows
        .map(row => ({
          id: typeof row?.id === 'string' ? row.id : '',
          path: typeof row?.path === 'string' ? row.path : '',
          title: typeof row?.title === 'string' ? row.title : '',
        }))
        .filter(row => row.id && row.path)
    } catch {
      return []
    }
  }

  /** 卡片绑定的工作区：注册表里的记录优先，其次用保存下来的路径。 */
  function workspaceOf(task) {
    if (!task?.workspaceId && !task?.workspacePath) return null
    const rows = registeredWorkspaces()
    const row = task.workspaceId ? rows.find(entry => entry.id === task.workspaceId) : null
    if (row) return row
    if (task.workspacePath) {
      const byPath = rows.find(entry => entry.path === task.workspacePath)
      if (byPath) return byPath
      return {
        id: task.workspaceId || '',
        path: task.workspacePath,
        title: task.workspaceTitle || basename(task.workspacePath),
      }
    }
    return null
  }

  /**
   * 解析一个工作区选择：客户端给的是 `{ workspaceId, workspacePath }`，工具给的是字符串
   * （id / 绝对路径 / 标题）。返回 `{ ok, value }`，value 为 null 表示「跟随默认目录」。
   */
  async function settleWorkspace(selector) {
    if (!selector || typeof selector !== 'object') return { ok: true, value: null }
    const rawId = typeof selector.workspaceId === 'string' ? selector.workspaceId.trim() : ''
    const rawPath = typeof selector.workspacePath === 'string' ? selector.workspacePath.trim() : ''
    const rawTitle = typeof selector.workspaceTitle === 'string' ? selector.workspaceTitle.trim() : ''
    if (!rawId && !rawPath) return { ok: true, value: null }
    const rows = registeredWorkspaces()
    const byId = rawId ? rows.find(entry => entry.id === rawId) : null
    if (byId) return { ok: true, value: byId }
    if (!rawPath) return { ok: false, error: '工作区已不存在，请重新选择' }
    const direct = rows.find(entry => entry.path === rawPath)
    if (direct) return { ok: true, value: direct }
    if (!isAbsolute(rawPath)) return { ok: false, error: '工作区路径必须是绝对路径' }
    try {
      const canonical = await realpath(rawPath)
      const match = rows.find(entry => entry.path === canonical)
      if (match) return { ok: true, value: match }
      const info = await stat(canonical)
      if (!info.isDirectory()) return { ok: false, error: `工作区不是目录：${rawPath}` }
      return { ok: true, value: { id: rawId, path: canonical, title: rawTitle || basename(rawPath) } }
    } catch {
      return { ok: false, error: `工作区目录不可用：${rawPath}` }
    }
  }

  /** 工具里的 workspace 参数：工作区 id、绝对路径或已注册工作区标题。 */
  async function settleWorkspaceText(value) {
    const text = typeof value === 'string' ? value.trim() : ''
    if (!text) return { ok: true, value: null }
    const rows = registeredWorkspaces()
    const row =
      rows.find(entry => entry.id === text) ||
      rows.find(entry => entry.path === text) ||
      rows.find(entry => entry.title && entry.title === text)
    if (row) return { ok: true, value: row }
    if (isAbsolute(text)) return settleWorkspace({ workspacePath: text })
    return { ok: false, error: `找不到工作区：${text}` }
  }

  const workspaceFields = workspace => ({
    workspaceId: workspace?.id || null,
    workspacePath: workspace?.path || null,
    workspaceTitle: workspace?.title || null,
  })

  const workspaceChanged = (task, workspace) =>
    (task?.workspaceId || '') !== (workspace?.id || '') || (task?.workspacePath || '') !== (workspace?.path || '')

  const hasWorkspaceInput = body =>
    Boolean(body && typeof body === 'object') &&
    (body.workspace !== undefined || body.workspaceId !== undefined || body.workspacePath !== undefined)

  const withoutWorkspace = body => {
    const { workspace, workspaceId, workspacePath, workspaceTitle, ...rest } = body ?? {}
    return rest
  }

  /** 工具加卡没指定工作区时，跟随发起它的会话所在的工作区。 */
  async function toolWorkspace(args, actorSessionId) {
    if (args?.workspace !== undefined) return settleWorkspaceText(args.workspace)
    if (!actorSessionId) return { ok: true, value: null }
    const directory = sessionDirectory(actorSessionId)
    if (!directory) return { ok: true, value: null }
    const match = registeredWorkspaces().find(entry => entry.path === directory)
    return { ok: true, value: match || null }
  }

  /** 派发时新建会话：有绑定工作区就落在那里，否则用宿主默认目录。 */
  async function openSession(task) {
    const ctrl = sessionController()
    if (!ctrl) throw new Error('当前环境没有会话服务，无法派发任务')
    const workspace = workspaceOf(task)
    if (workspace) {
      try {
        const value = workspace.id
          ? await ctrl.create({ workspaceId: workspace.id })
          : await ctrl.create({ cwd: workspace.path })
        return String(value.sessionId)
      } catch (error) {
        if (!workspace.id) throw error
        try {
          const value = await ctrl.create({ cwd: workspace.path })
          return String(value.sessionId)
        } catch {
          throw error
        }
      }
    }
    const cwd = boardDirectory()
    let workspaces = []
    try {
      workspaces = ctx.get('workspaceRegistry')?.list?.() ?? []
    } catch {
      workspaces = []
    }
    const fallback = workspaces.find(row => row?.path === cwd) ?? workspaces[0]
    try {
      const value = fallback ? await ctrl.create({ workspaceId: fallback.id }) : await ctrl.create({ cwd })
      return String(value.sessionId)
    } catch (error) {
      if (!fallback) throw error
      const value = await ctrl.create({ cwd })
      return String(value.sessionId)
    }
  }

  /** 派发一张卡：Codex 卡走 ACP 运行队列，DSH 卡新建/复用会话后投递提示词。 */
  async function dispatch(task, options = {}) {
    if (!task) return { ok: false, error: '任务不存在' }
    await ready
    if (inflight.has(task.id)) return { ok: false, error: '这张卡正在派发中' }
    if (task.executor === 'codex') {
      if (options.sessionId) return { ok: false, error: 'Codex 卡不能在当前会话里执行' }
      inflight.add(task.id)
      try {
        const result = await codex.start(task)
        return result.ok ? { ...result, executor: 'codex' } : result
      } finally {
        inflight.delete(task.id)
      }
    }
    const ctrl = sessionController()
    if (!ctrl) return { ok: false, error: '当前环境没有会话服务，无法派发任务' }
    inflight.add(task.id)
    try {
      let sessionId = options.sessionId || task.sessionId
      if (!sessionId) sessionId = await openSession(task)
      board.markDispatched(task.id, sessionId)
      await board.flushNow()
      const signal = new AbortController().signal
      await ctrl.prompt(
        {
          sessionId,
          requestId: `tb-${task.id}-${Date.now().toString(36)}`,
          mode: 'queue',
          content: [{ type: 'text', text: buildPrompt(task) }],
        },
        signal,
      )
      return { ok: true, sessionId }
    } catch (error) {
      board.markDispatchFailed(task.id, messageOf(error))
      await board.flushNow()
      return { ok: false, error: messageOf(error) }
    } finally {
      inflight.delete(task.id)
    }
  }

  const scheduleService = () => ctx.get('schedule')
  const boardDirectory = () => ctx.get('workingDirectory')?.defaultDirectory || process.cwd()

  /** 某个会话自己的工作目录；会话不在内存里时返回空串。 */
  function sessionDirectory(sessionId) {
    if (!sessionId) return ''
    try {
      const session = ctx.get('sessions')?.get?.(sessionId)
      if (!session) return ''
      return ctx.get('workingDirectory')?.get?.(session) || ''
    } catch {
      return ''
    }
  }

  /** 自动化会话落在哪个工作区：优先发起操作的会话，其次是看板已有的工作区。 */
  function automationDirectory(sessionId) {
    const own = sessionDirectory(sessionId)
    if (own) return own
    try {
      const workspace = ctx.get('workspaceRegistry')?.list?.()?.[0]
      if (workspace?.path) return workspace.path
    } catch {
      // 没有工作区注册表，用部署默认目录
    }
    return boardDirectory()
  }

  // 定时任务目录：本地缓存 1.5 秒，schedule/changed 时立刻失效。
  let catalog = { at: 0, byId: new Map(), stamp: '' }

  function invalidateCatalog() {
    catalog = { at: 0, byId: new Map(), stamp: catalog.stamp }
  }

  async function automationIndex() {
    const service = scheduleService()
    if (typeof service?.catalog !== 'function') return new Map()
    if (catalog.at && Date.now() - catalog.at < 1500) return catalog.byId
    try {
      const entries = await service.catalog()
      const byId = new Map()
      const signature = []
      for (const entry of Array.isArray(entries) ? entries : []) {
        if (!entry?.id) continue
        const scheduledAt = Date.parse(entry.scheduledAt)
        const deliveredAt = entry.lastDelivery ? Date.parse(entry.lastDelivery.deliveredAt) : NaN
        const status = typeof entry.status === 'string' ? entry.status : 'active'
        byId.set(String(entry.id), {
          status,
          nextAt: Number.isFinite(scheduledAt) ? scheduledAt : null,
          lastDeliveredAt: Number.isFinite(deliveredAt) ? deliveredAt : null,
        })
        signature.push(`${entry.id}:${status}:${entry.scheduledAt}`)
      }
      catalog = { at: Date.now(), byId, stamp: signature.sort().join('|') }
      return byId
    } catch (error) {
      ctx.logger?.warn?.('task-board: 读取定时任务失败', error)
      return catalog.byId
    }
  }

  /** 看板快照 + 每张自动化卡的实时状态。 */
  async function snapshot() {
    const state = board.list()
    state.macCalendarAvailable = process.platform === 'darwin'
    const index = await automationIndex()
    state.schedulesRevision = catalog.stamp || ''
    state.workspaces = registeredWorkspaces()
    state.defaultWorkspacePath = boardDirectory()
    state.workspacesRevision = state.workspaces.map(entry => `${entry.id}:${entry.path}:${entry.title}`).sort().join('|')
    state.spacesRevision = `${state.activeSpaceId}:${state.spaces
      .map(space => `${space.id}:${space.name}:${space.order}`)
      .join('|')}`
    state.agent = agentSnapshot()
    const agentStatus = state.agent.status
    state.agentRevision = `${agentStatus.state}:${agentStatus.checkedAt}:${state.agent.config.model}:${state.agent.config.permissionMode}:${state.agent.config.codexPath}:${state.agent.config.adapterCommand}`
    if (!index.size) return state
    state.tasks = state.tasks.map(task => {
      if (!task.automation?.scheduleId) return task
      const runtime = index.get(task.automation.scheduleId)
      return runtime ? { ...task, automation: { ...task.automation, runtime } } : task
    })
    return state
  }

  function scheduleTitle(task) {
    return `任务看板 · ${task.title}`.trim().slice(0, 120)
  }

  async function createSchedule(task, spec, sessionId) {
    const service = scheduleService()
    if (typeof service?.create !== 'function') return { ok: false, error: '当前环境没有定时任务服务，自动化不可用' }
    const cwd = workspaceOf(task)?.path || automationDirectory(sessionId)
    try {
      const entry = await service.create({
        title: scheduleTitle(task),
        prompt: buildPrompt(task),
        timing: { kind: 'rrule', rrule: spec.rrule },
        target: { kind: 'new_once', create: { cwd } },
      })
      invalidateCatalog()
      return { ok: true, entry, cwd }
    } catch (error) {
      return { ok: false, error: messageOf(error) }
    }
  }

  async function editSchedule(scheduleId, patch) {
    const service = scheduleService()
    if (typeof service?.edit !== 'function') return { ok: false, error: '当前环境没有定时任务服务，自动化不可用' }
    try {
      const result = await service.edit({ id: scheduleId, action: 'update', patch })
      invalidateCatalog()
      if (result?.code === 'schedule_not_found') return { ok: false, error: '定时任务已不存在' }
      if (result?.code === 'schedule_conflict') return { ok: false, error: '定时任务已在别处修改，请刷新后重试' }
      return { ok: true, entry: result }
    } catch (error) {
      return { ok: false, error: messageOf(error) }
    }
  }

  async function deleteSchedule(scheduleId) {
    const service = scheduleService()
    if (!scheduleId || typeof service?.edit !== 'function') return { ok: true }
    try {
      const result = await service.edit({ id: scheduleId, action: 'delete' })
      invalidateCatalog()
      if (result?.code === 'schedule_not_found') return { ok: true, missing: true }
      return { ok: true }
    } catch (error) {
      return { ok: false, error: messageOf(error) }
    }
  }

  /** 给卡片挂上定时任务；同时记下预留会话，投递后自动接管。 */
  async function attachAutomation(task, input, sessionId) {
    const spec = buildRrule(input)
    const created = await createSchedule(task, spec, sessionId)
    if (!created.ok) return { ok: false, error: created.error }
    const entry = created.entry ?? {}
    const reserved = entry.target?.kind === 'new_once' ? String(entry.target.sessionId) : null
    board.setAutomation(task.id, {
      scheduleId: String(entry.id ?? ''),
      rrule: spec.rrule,
      frequency: spec.frequency,
      time: spec.time,
      weekdays: spec.weekdays,
      timeZone: spec.timeZone,
      targetPath: created.cwd || '',
      active: entry.status !== 'paused',
      reservedSessionId: reserved,
    })
    await board.flushNow()
    return { ok: true }
  }

  const hasTiming = input =>
    Boolean(input && typeof input === 'object') &&
    (typeof input.rrule === 'string' || typeof input.frequency === 'string' || typeof input.time === 'string' || Array.isArray(input.weekdays))

  /** 规则 → 下一次执行；不支持的规则返回 error。 */
  function nextAtFor(rrule, zone, after = Date.now()) {
    try {
      const at = nextOccurrence(rrule, after, zone)
      return { at: at ?? null, error: '' }
    } catch (error) {
      return { at: null, error: error instanceof RruleError ? error.message : messageOf(error) }
    }
  }

  /** Codex 卡的自动化：规则存在卡片里，由插件自己到点触发。 */
  function createBoardAutomation(task, input, options = {}) {
    const spec = buildRrule(input)
    const calc = nextAtFor(spec.rrule, spec.timeZone)
    if (!calc.at) return { ok: false, error: calc.error || '规则算不出下一次执行时间' }
    board.setAutomation(task.id, {
      engine: 'board',
      scheduleId: '',
      rrule: spec.rrule,
      frequency: spec.frequency,
      time: spec.time,
      weekdays: spec.weekdays,
      timeZone: spec.timeZone,
      active: options.active !== false,
      nextAt: calc.at,
      lastFiredAt: options.lastFiredAt ?? null,
      targetPath: '',
      reservedSessionId: null,
      error: '',
    })
    return { ok: true }
  }

  /**
   * 处理 add/update 里的 automation：
   * 缺省表示「没改规则」；frequency=none 表示取消自动化。
   * Codex 卡用插件内调度（engine: board），DSH 卡沿用宿主 schedule。
   */
  async function applyAutomation(task, input, sessionId) {
    const existing = task.automation
    const remove = Boolean(input && typeof input === 'object' && (input.frequency === 'none' || input.frequency === 'off' || input.remove === true))
    if (remove) {
      if (existing?.scheduleId) {
        const result = await deleteSchedule(existing.scheduleId)
        if (!result.ok) return { warning: `自动化任务没有删除：${result.error}` }
      }
      board.setAutomation(task.id, null)
      return {}
    }
    const engine = task.executor === 'codex' ? 'board' : 'dsh'
    if (!existing) {
      if (!hasTiming(input)) return {}
      if (engine === 'board') {
        const result = createBoardAutomation(task, input)
        return result.ok ? {} : { warning: `自动化没有生效：${result.error}` }
      }
      const result = await attachAutomation(task, input, sessionId)
      return result.ok ? {} : { warning: `自动化没有生效：${result.error}` }
    }
    if (existing.engine === 'board' && engine === 'board') {
      const spec = hasTiming(input) ? buildRrule(input) : null
      const active = typeof input?.active === 'boolean' ? input.active : existing.active
      let nextAt = existing.nextAt || null
      if (spec) {
        const calc = nextAtFor(spec.rrule, spec.timeZone)
        if (!calc.at) return { warning: `自动化没有更新：${calc.error || '规则算不出下一次执行时间'}` }
        nextAt = calc.at
      }
      if (active && (!nextAt || nextAt <= Date.now())) {
        const calc = nextAtFor(spec?.rrule || existing.rrule, spec?.timeZone || existing.timeZone)
        nextAt = calc.at || null
      }
      board.setAutomation(task.id, {
        ...existing,
        engine: 'board',
        ...(spec
          ? { rrule: spec.rrule, frequency: spec.frequency, time: spec.time, weekdays: spec.weekdays, timeZone: spec.timeZone }
          : {}),
        active,
        nextAt,
        error: '',
      })
      return {}
    }
    if (existing.engine !== 'board' && engine === 'dsh') {
      const spec = hasTiming(input) ? buildRrule(input) : null
      const targetPath = workspaceOf(task)?.path || ''
      const patch = { title: scheduleTitle(task), prompt: buildPrompt(task) }
      if (spec && spec.rrule !== existing.rrule) patch.timing = { kind: 'rrule', rrule: spec.rrule }
      // 换了工作区：下一次投递要在新目录里建会话，定时任务的目标也要跟着改。
      const retarget = Boolean(targetPath && targetPath !== (existing.targetPath || ''))
      if (retarget) patch.target = { kind: 'new_once', create: { cwd: targetPath } }
      const active = typeof input?.active === 'boolean' ? input.active : existing.active
      if (active !== existing.active) patch.active = active
      const result = await editSchedule(existing.scheduleId, patch)
      if (!result.ok) return { warning: `自动化任务没有更新：${result.error}` }
      const reserved = retarget && result.entry?.target?.kind === 'new_once' ? String(result.entry.target.sessionId) : ''
      board.setAutomation(task.id, {
        ...existing,
        ...(spec && spec.rrule !== existing.rrule
          ? { rrule: spec.rrule, frequency: spec.frequency, time: spec.time, weekdays: spec.weekdays, timeZone: spec.timeZone }
          : {}),
        ...(retarget ? { targetPath, reservedSessionId: reserved || existing.reservedSessionId } : {}),
        active,
        error: '',
      })
      return {}
    }
    // 执行者换了但自动化还没迁移：返回提示，由 switchExecutor 负责迁移。
    return { warning: '自动化需要先随执行者一起迁移，请重新保存规则' }
  }

  /**
   * 自动化卡进入已完成时暂停定时，离开已完成时恢复。
   * 「已完成」对周期任务只能是停表，否则下一轮到点会把卡片从已完成拽回进行中。
   */
  async function syncAutomationByColumn(task) {
    const automation = task?.automation
    if (!automation) return ''
    const shouldRun = task.column !== 'done'
    if (automation.engine === 'board') {
      if ((automation.active !== false) === shouldRun) return ''
      let nextAt = automation.nextAt || null
      if (shouldRun) {
        const calc = nextAtFor(automation.rrule, automation.timeZone)
        nextAt = calc.at || nextAt
      }
      board.setAutomation(task.id, { ...automation, active: shouldRun, nextAt })
      return ''
    }
    if (!automation.scheduleId) return ''
    if ((automation.active !== false) === shouldRun) return ''
    const result = await editSchedule(automation.scheduleId, { active: shouldRun })
    if (!result.ok) return `自动化没有${shouldRun ? '恢复' : '暂停'}：${result.error}`
    board.setAutomation(task.id, { ...automation, active: shouldRun })
    return ''
  }

  /** 执行者切换时迁移自动化：DSH 定时任务 ⇄ 插件内调度。 */
  async function migrateExecutor(task, next) {
    const automation = task.automation
    if (!automation) return { ok: true }
    if (next === 'codex') {
      if (automation.engine === 'board') return { ok: true }
      if (!automation.rrule) return { ok: false, error: '这张卡的自动化缺少重复规则，无法切到 Codex' }
      const calc = nextAtFor(automation.rrule, automation.timeZone)
      if (!calc.at) return { ok: false, error: `这张卡的重复规则暂不支持 Codex 调度：${calc.error || '算不出下一次执行时间'}` }
      if (automation.scheduleId) {
        const removed = await deleteSchedule(automation.scheduleId)
        if (!removed.ok) return { ok: false, error: `DSH 定时任务没有删除：${removed.error}` }
      }
      board.setAutomation(task.id, {
        engine: 'board',
        scheduleId: '',
        rrule: automation.rrule,
        frequency: automation.frequency,
        time: automation.time,
        weekdays: automation.weekdays,
        timeZone: automation.timeZone,
        active: automation.active,
        nextAt: calc.at,
        lastFiredAt: automation.lastFiredAt,
        targetPath: '',
        reservedSessionId: null,
        error: '',
      })
      return { ok: true }
    }
    if (automation.engine === 'dsh') return { ok: true }
    if (!automation.rrule) return { ok: false, error: '自动化缺少重复规则，无法交给 DSH 定时任务' }
    const spec = {
      rrule: automation.rrule,
      frequency: automation.frequency,
      time: automation.time,
      weekdays: automation.weekdays,
      timeZone: automation.timeZone,
    }
    const created = await createSchedule(task, spec, '')
    if (!created.ok) return { ok: false, error: created.error }
    const entry = created.entry ?? {}
    if (automation.active === false) await editSchedule(entry.id, { active: false })
    board.setAutomation(task.id, {
      ...automation,
      engine: 'dsh',
      scheduleId: String(entry.id ?? ''),
      targetPath: created.cwd || '',
      reservedSessionId: entry.target?.kind === 'new_once' ? String(entry.target.sessionId) : null,
      nextAt: null,
      error: '',
    })
    return { ok: true }
  }

  /** 切换卡片执行者：运行中拒绝；Codex 不可用拒绝；顺带迁移自动化。 */
  async function switchExecutor(task, next) {
    if (!EXECUTORS.has(next)) return { ok: false, error: `未知执行者：${next}` }
    if (task.executor === next) return { ok: true }
    if (task.running) return { ok: false, error: '这张卡正在执行，结束或停止后再换执行者' }
    if (next === 'codex') {
      const status = await codex.detect()
      if (status.state !== 'ready') return { ok: false, error: `Codex 暂不可用：${status.message}` }
    }
    const migrated = await migrateExecutor(task, next)
    if (!migrated.ok) return migrated
    board.update(task.id, { executor: next, sessionId: null, codex: null })
    await board.flushNow()
    return { ok: true }
  }

  /** 插件内调度的 Codex 自动化：到点交给运行队列，然后算下一次。 */
  async function automationTick() {
    if (ticking) return
    ticking = true
    try {
      await ready
      const now = Date.now()
      for (const task of [...board.tasks]) {
        const automation = task.automation
        if (!automation || automation.engine !== 'board' || automation.active === false) continue
        if (task.executor !== 'codex' || task.column === 'done') continue
        if (codex.isBusy(task.id)) continue
        let nextAt = automation.nextAt || null
        if (!nextAt) {
          const calc = nextAtFor(automation.rrule, automation.timeZone)
          board.setAutomation(task.id, { ...automation, nextAt: calc.at, error: calc.error || '' })
          continue
        }
        if (nextAt > now) continue
        board.setAutomation(task.id, { ...automation, error: '' })
        const result = await codex.start(task)
        if (!result.ok) {
          // 起不来（缺适配器/未登录等）就把下一轮推到规则里的下一次，避免每 30 秒重试刷日志。
          const calc = nextAtFor(automation.rrule, automation.timeZone, now + 1_000)
          board.setAutomation(task.id, {
            ...board.find(task.id)?.automation,
            nextAt: calc.at,
            error: `Codex 没有启动：${result.error}`,
          })
          await board.flushNow()
          continue
        }
        const calc = nextAtFor(automation.rrule, automation.timeZone, now + 1_000)
        board.setAutomation(task.id, {
          ...board.find(task.id)?.automation,
          nextAt: calc.at,
          lastFiredAt: now,
          error: calc.error || '',
        })
        await board.flushNow()
      }
    } catch (error) {
      log('task-board: 自动化 tick 失败', error)
    } finally {
      ticking = false
    }
  }

  /**
   * 空间队列：逐张派发待办卡。成功的卡自动验收进「已完成」，失败的卡留在「待验收」并记一条错误。
   * 当前卡还在跑就等下一轮；卡被删除、挪走或用户停止后直接跳到下一张。
   */
  async function queueTick() {
    if (queueBusy) return
    queueBusy = true
    try {
      await ready
      for (const space of [...board.spaces]) {
        if (!space.queue?.active) continue
        let queue = board.spaces.find(entry => entry.id === space.id)?.queue
        if (queue?.currentId) {
          const current = board.find(queue.currentId)
          if (current?.running) continue
          if (current) {
            const failed = Boolean(current.error) || current.phase === 'error'
            if (current.column === 'review' && !failed) {
              board.accept(current.id)
            } else if (failed) {
              board.queueRelease(space.id, {
                error: `「${current.title}」没有完成：${current.error || '执行出错'}`,
              })
            }
          }
          // accept 之后 currentId 还在；删除/挪走/失败也走这里统一释放。
          if (board.spaces.find(entry => entry.id === space.id)?.queue?.currentId) board.queueRelease(space.id)
          await board.flushNow()
        }
        while (true) {
          queue = board.spaces.find(entry => entry.id === space.id)?.queue
          if (!queue?.active) break
          const task = board.queueNext(space.id)
          if (!task) break
          const result = await dispatch(task)
          if (!result.ok) {
            board.queueRelease(space.id, { error: `「${task.title}」没有启动：${result.error}` })
            await board.flushNow()
            continue
          }
          await board.flushNow()
          break
        }
        await board.flushNow()
      }
    } catch (error) {
      log('task-board: 空间队列推进失败', error)
    } finally {
      queueBusy = false
    }
  }

  /** 启动时接管：子进程已不在的 Codex 卡标成中断，再开始检测与调度。 */
  async function bootCodex() {
    await ready
    let changed = false
    for (const task of board.tasks) {
      if (task.executor === 'codex' && task.running) {
        board.interruptCodex(task.id)
        changed = true
      }
    }
    if (changed) await board.flushNow()
    codex.detect({ force: true }).catch(error => log('task-board: Codex 检测失败', error))
    await automationTick()
    void queueTick()
  }

  const agentSnapshot = () => ({ status: codex.statusSnapshot(), config: codex.configSnapshot() })

  /** 立即执行一张卡：自动化卡走定时任务投递，普通卡走会话派发。 */
  async function runNow(task) {
    if (!task) return { ok: false, error: '任务不存在' }
    await ready
    if (task.executor === 'codex') return dispatch(task, {})
    const scheduleId = task.automation?.scheduleId
    const service = scheduleService()
    if (!scheduleId || typeof service?.run !== 'function') return dispatch(task, {})
    if (inflight.has(task.id)) return { ok: false, error: '这张卡正在派发中' }
    inflight.add(task.id)
    try {
      const value = await service.run({ id: scheduleId })
      invalidateCatalog()
      if (value?.code === 'schedule_execution_pending') return { ok: true, pending: true }
      if (value?.code === 'schedule_not_found') return { ok: false, error: '自动化任务已不存在，请重新设置规则' }
      return { ok: true, sessionId: value?.target?.sessionId ? String(value.target.sessionId) : task.sessionId ?? null }
    } catch (error) {
      return { ok: false, error: messageOf(error) }
    } finally {
      inflight.delete(task.id)
    }
  }

  async function stop(task) {
    if (!task) return { ok: false, error: '任务不存在' }
    if (task.executor === 'codex') {
      await ready
      return codex.stop(task.id)
    }
    if (!task.sessionId) return { ok: false, error: '这张卡还没有会话' }
    const ctrl = sessionController()
    if (!ctrl) return { ok: false, error: '当前环境没有会话服务' }
    try {
      ctrl.cancel({ sessionId: task.sessionId })
      board.move(task.id, 'todo')
      task.running = false
      task.phase = 'stopped'
      task.updatedAt = Date.now()
      board.touch()
      return { ok: true }
    } catch (error) {
      return { ok: false, error: messageOf(error) }
    }
  }

  // 会话事件 → 卡片进度。只关心本插件派发出去的会话，以及自动化预留的会话。
  ctx.effect(
    () =>
      ctx.on('session/event', (session, event) => {
        const sessionId = typeof session === 'string' ? session : session?.id
        if (!sessionId || !event) return
        const changed = board.applyEvent(String(sessionId), event)
        if (!changed.length) return
        if (event.type === 'turn/end') void queueTick()
        if (event.type === 'turn/end' || event.type === 'assistant/message') board.flush()
      }),
    'task-board: session progress',
  )

  // 定时任务有变动时，卡片上的「下次执行」要重新读。
  ctx.effect(() => ctx.on('schedule/changed', invalidateCatalog), 'task-board: schedule changes')

  // HTTP：面板读写看板。
  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'prefix',
        path: PANEL_PATH,
        handler: async (req, res) => {
          try {
            const rejection = rejectionOf(ctx, req)
            if (rejection) {
              json(res, rejection, { error: '未授权' })
              return
            }
            const url = new URL(req.url, 'http://task-board.local')
            const route = url.pathname.slice(PANEL_PATH.length) || '/'
            if (await handleImage(boardRoot, req, res, route)) return
            if (route === '/state' && req.method === 'GET') {
              await ready
              json(res, 200, await snapshot())
              return
            }
            if (route === '/op' && req.method === 'POST') {
              await ready
              const body = await readJson(req)
              if (typeof body?.op === 'string' && body.op.startsWith('macCalendar')) {
                const site = req.headers['sec-fetch-site']
                if ((site && site !== 'same-origin' && site !== 'none') ||
                    !/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] || '')) {
                  json(res, 403, { error: '拒绝跨站请求' })
                  return
                }
              }
              const result = await operate(body)
              json(res, 200, result)
              return
            }
            json(res, 404, { error: '未知接口' })
          } catch (error) {
            if (res.headersSent) {
              res.end()
              return
            }
            json(res, Number(error?.status) || 500, { error: messageOf(error) })
          }
        },
      }),
    'task-board: /task-board routes',
  )

  async function operate(body) {
    const op = typeof body?.op === 'string' ? body.op : ''
    const id = typeof body?.id === 'string' ? body.id : ''
    const fail = async error => ({ ok: false, error, state: await snapshot() })
    const done = task => ({ ok: true, task: { ...task } })
    switch (op) {
      case 'macCalendarAuthorize':
      case 'macCalendarList':
      case 'macCalendarPreview':
      case 'macCalendarConfirm': {
        try {
          const method = { macCalendarAuthorize: 'authorize', macCalendarList: 'list', macCalendarPreview: 'preview', macCalendarConfirm: 'confirm' }[op]
          const result = await calendarTransfer[method](body)
          return { ok: true, ...result, ...(method === 'confirm' ? { state: await snapshot() } : {}) }
        } catch (error) {
          return { ok: false, error: messageOf(error) }
        }
      }
      case 'add': {
        const space = spaceBy(body.spaceId)
        if (!space) return fail('空间不存在')
        if (body?.executor !== undefined && !EXECUTORS.has(body.executor)) return fail(`未知执行者：${body.executor}`)
        const overlong = noteOverflow(body?.note)
        if (overlong) return fail(overlong)
        let workspace = null
        if (hasWorkspaceInput(body)) {
          const picked = typeof body.workspace === 'string' ? await settleWorkspaceText(body.workspace) : await settleWorkspace(body)
          if (!picked.ok) return fail(picked.error)
          workspace = picked.value
        }
        const task = board.add({ ...withoutWorkspace(body), ...workspaceFields(workspace), spaceId: space.id }, { source: 'board' })
        const warnings = []
        if (task.executor === 'codex') {
          const status = await codex.detect()
          if (status.state !== 'ready') warnings.push(`Codex 暂不可用：${status.message}`)
        }
        if (body?.automation) {
          const result = await applyAutomation(task, body.automation)
          if (result.warning) warnings.push(result.warning)
        }
        await board.flushNow()
        return { ...done(task), ...(warnings.length ? { warning: warnings.join('；') } : {}), state: await snapshot() }
      }
      case 'update': {
        const task = board.find(id)
        if (!task) return fail('任务不存在')
        const overlong = noteOverflow(body?.note)
        if (overlong) return fail(overlong)
        if (body?.executor !== undefined && body.executor !== task.executor) {
          const switched = await switchExecutor(task, body.executor)
          if (!switched.ok) return fail(switched.error)
        }
        if (hasWorkspaceInput(body)) {
          const picked = typeof body.workspace === 'string' ? await settleWorkspaceText(body.workspace) : await settleWorkspace(body)
          if (!picked.ok) return fail(picked.error)
          if (workspaceChanged(task, picked.value)) {
            if (task.running) return fail('这张卡正在执行，结束或停止后再换工作区')
            board.update(id, { ...workspaceFields(picked.value), sessionId: null })
          } else {
            board.update(id, workspaceFields(picked.value))
          }
        }
        board.update(id, withoutWorkspace(body))
        const result = await applyAutomation(task, body?.automation)
        await board.flushNow()
        return { ...done(task), ...(result.warning ? { warning: result.warning } : {}), state: await snapshot() }
      }
      case 'move': {
        const task = board.move(id, body?.column)
        if (!task) return fail('任务不存在或状态无效')
        const warning = await syncAutomationByColumn(task)
        await board.flushNow()
        void queueTick()
        return { ...done(task), ...(warning ? { warning } : {}), state: await snapshot() }
      }
      case 'reorder': {
        const result = board.reorder(
          id,
          typeof body?.targetId === 'string' && body.targetId ? body.targetId : null,
          body?.position === 'after' ? 'after' : 'before',
        )
        if (!result.ok) return fail(result.error)
        await board.flushNow()
        return { ...done(result.task), state: await snapshot() }
      }
      case 'remove': {
        const task = board.find(id)
        if (!task) return fail('任务不存在')
        if (task.executor === 'codex' && codex.isBusy(task.id)) codex.stop(task.id)
        if (task.automation?.scheduleId) {
          const result = await deleteSchedule(task.automation.scheduleId)
          if (!result.ok) return fail(`自动化任务没有删除：${result.error}`)
        }
        board.remove(id)
        await board.flushNow()
        await pruneImages(boardRoot, board.tasks.map(entry => entry.note))
        void queueTick()
        return { ok: true, state: await snapshot() }
      }
      case 'accept': {
        const task = board.accept(id)
        if (!task) return fail('任务不存在')
        await board.flushNow()
        void queueTick()
        return { ...done(task), state: await snapshot() }
      }
      case 'clearDone': {
        const space = spaceBy(body.spaceId)
        if (!space) return fail('空间不存在')
        const removed = board.clearDone(space.id)
        await board.flushNow()
        await pruneImages(boardRoot, board.tasks.map(entry => entry.note))
        return { ok: true, removed, state: await snapshot() }
      }
      case 'addEvent': {
        const wantsTask = body?.createTask === true
        const space = wantsTask ? spaceBy(body.spaceId) : null
        if (wantsTask && !space) return fail('空间不存在')
        const result = board.addEvent(body)
        if (!result.ok) return fail(result.error)
        let task = null
        if (wantsTask) {
          task = createTaskFromEvent(result.event, space)
          const linked = board.linkEventTask(result.event.id, task.id)
          if (!linked.ok) {
            board.remove(task.id)
            board.removeEvent(result.event.id)
            return fail(linked.error)
          }
        }
        await board.flushNow()
        return { ok: true, event: { ...result.event }, ...(task ? { task: { ...task } } : {}), state: await snapshot() }
      }
      case 'updateEvent': {
        const result = board.updateEvent(id, body)
        if (!result.ok) return fail(result.error)
        await board.flushNow()
        return { ok: true, event: { ...result.event }, state: await snapshot() }
      }
      case 'removeEvent': {
        const result = board.removeEvent(id)
        if (!result.ok) return fail(result.error)
        await board.flushNow()
        return { ok: true, state: await snapshot() }
      }
      case 'eventToTask': {
        const event = board.findEvent(id)
        if (!event) return fail('日程不存在')
        if (event.taskId) return fail('这条日程已经关联任务了')
        const space = spaceBy(body.spaceId)
        if (!space) return fail('空间不存在')
        const task = createTaskFromEvent(event, space)
        const linked = board.linkEventTask(event.id, task.id)
        if (!linked.ok) {
          board.remove(task.id)
          return fail(linked.error)
        }
        await board.flushNow()
        return { ok: true, event: { ...linked.event }, task: { ...task }, state: await snapshot() }
      }
      case 'addSpace': {
        const result = board.addSpace(body?.name)
        if (!result.ok) return fail(result.error)
        await board.flushNow()
        return { ok: true, space: { ...result.space }, state: await snapshot() }
      }
      case 'removeSpace': {
        const result = board.removeSpace(id)
        if (!result.ok) return fail(result.error)
        await board.flushNow()
        return { ok: true, moved: result.moved, state: await snapshot() }
      }
      case 'selectSpace': {
        const space = board.selectSpace(id)
        if (!space) return fail('空间不存在')
        await board.flushNow()
        return { ok: true, space: { ...space }, state: await snapshot() }
      }
      case 'startQueue': {
        const space = spaceBy(body.spaceId)
        if (!space) return fail('空间不存在')
        const result = board.startQueue(space.id)
        if (!result.ok) return fail(result.error)
        await board.flushNow()
        void queueTick()
        return { ok: true, count: result.count, state: await snapshot() }
      }
      case 'stopQueue': {
        const space = spaceBy(body.spaceId)
        if (!space) return fail('空间不存在')
        const result = board.stopQueue(space.id)
        if (!result.ok) return fail(result.error)
        await board.flushNow()
        return { ok: true, state: await snapshot() }
      }
      case 'dispatch': {
        const task = board.find(id)
        const result = await runNow(task)
        void queueTick()
        return { ...result, state: await snapshot() }
      }
      case 'stop': {
        const result = await stop(board.find(id))
        void queueTick()
        return { ...result, state: await snapshot() }
      }
      case 'agentDetect': {
        await codex.detect({ force: true })
        return { ok: true, agent: agentSnapshot(), state: await snapshot() }
      }
      case 'agentTest': {
        const result = await codex.test()
        return { ...result, agent: agentSnapshot(), state: await snapshot() }
      }
      case 'agentSave': {
        const saved = await codex.saveConfig(body?.config)
        if (!saved.ok) return fail(saved.error)
        await codex.detect({ force: true })
        return { ok: true, agent: agentSnapshot(), state: await snapshot() }
      }
      default:
        return fail(`未知操作：${op || '（空）'}`)
    }
  }

  // 工具：让会话里的 agent 也能读写这块看板。
  const tools = ctx.get('tools')
  if (tools) {
    ctx.effect(
      () =>
        tools.register({
          name: 'task_board',
          description:
            'Read and change the user\'s sidebar task board (kanban). Use action "add" when the user asks to put something on the board or track a task, "list" to see cards, "update" to change a card, "move" to change its column (todo, doing, review, done), "run" to dispatch a card to its own session, and "result" to read the latest result of a card. Pass "automation" on add or update when the card should run itself on a recurring schedule. Pass "workspace" on add or update to pin the card to a workspace so its session runs there. Cards are grouped into spaces: pass "space" (id or name) on add/list to target one, use action "spaces" to list them, and "addSpace" to create one.',
          parameters: {
            type: 'object',
            additionalProperties: false,
            properties: {
              action: {
                type: 'string',
                enum: ['add', 'list', 'spaces', 'addSpace', 'update', 'move', 'run', 'result', 'remove', 'agent'],
                description: 'Operation to perform.',
              },
              id: { type: 'string', description: 'Card id, from list or add.' },
              space: {
                type: 'string',
                description: 'For add/list: space id or name. Omit to use the active space.',
              },
              name: { type: 'string', description: 'For addSpace: name of the new space.' },
              title: { type: 'string', description: 'Card title.' },
              note: { type: 'string', description: 'Card details or acceptance criteria. Up to 20000 characters; longer input is rejected.' },
              tag: { type: 'string', description: 'Short label shown as a chip, such as 研发 or 写作.' },
              column: { type: 'string', enum: COLUMNS, description: 'Board column.' },
              progress: { type: 'number', description: 'Progress 0-100.' },
              here: { type: 'boolean', description: 'For run: execute in the current session instead of a new one.' },
              executor: {
                type: 'string',
                enum: ['dsh', 'codex'],
                description:
                  'For add/update: which executor runs this card. "dsh" (default) dispatches to a DSH session; "codex" runs it with the local Codex agent over ACP.',
              },
              workspace: {
                type: 'string',
                description:
                  'For add/update: workspace id, absolute directory path, or workspace title that this card should run in. Omit to keep the current/default target; pass an empty string to clear it.',
              },
              automation: {
                type: 'object',
                additionalProperties: false,
                description:
                  'For add/update: run this card automatically. frequency "daily", "weekly" or "hourly" plus an optional "time" (HH:MM) and "weekdays" (MO, TU, ...); "none" removes automation. active:false pauses, active:true resumes. For a custom RFC 5545 rule pass "rrule" instead.',
                properties: {
                  frequency: { type: 'string', enum: ['hourly', 'daily', 'weekly', 'none'], description: 'Repeat frequency; "none" removes automation.' },
                  time: { type: 'string', description: 'Local time of day, HH:MM. Ignored hour for hourly rules.' },
                  weekdays: {
                    type: 'array',
                    items: { type: 'string', enum: ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'] },
                    description: 'Weekdays for weekly rules.',
                  },
                  timeZone: { type: 'string', description: 'IANA time zone, for example Asia/Shanghai. Defaults to the Host zone.' },
                  rrule: { type: 'string', description: 'Full RFC 5545 RRULE text: one DTSTART line, a newline, and one RRULE line.' },
                  active: { type: 'boolean', description: 'Pause (false) or resume (true) an existing automation.' },
                },
              },
            },
            required: ['action'],
          },
          output: {
            schema: { type: 'object', additionalProperties: true },
            render: (_args, value) => [{ type: 'text', text: JSON.stringify(value, null, 2) }],
          },
          async execute(args, exec) {
            await ready
            const action = String(args?.action || '')
            const id = typeof args?.id === 'string' ? args.id : ''
            const actorSessionId = exec?.agent?.id ? String(exec.agent.id) : ''
            const fail = error => ({ ok: false, error })
            const detailed = async task => compact(task, (await automationIndex()).get(task.automation?.scheduleId))
            switch (action) {
              case 'add': {
                if (!args?.title) return fail('标题不能为空')
                if (args?.executor !== undefined && !EXECUTORS.has(args.executor)) return fail(`未知执行者：${args.executor}`)
                const overlong = noteOverflow(args?.note)
                if (overlong) return fail(overlong)
                const space = args?.space ? spaceBy(String(args.space)) : board.space()
                if (!space) return fail(`找不到空间：${args.space}`)
                const picked = await toolWorkspace(args, actorSessionId)
                if (!picked.ok) return fail(picked.error)
                const task = board.add(
                  { ...withoutWorkspace(args), ...workspaceFields(picked.value), spaceId: space.id },
                  { source: 'session', createdBy: actorSessionId || null },
                )
                const warnings = []
                if (task.executor === 'codex') {
                  const status = await codex.detect()
                  if (status.state !== 'ready') warnings.push(`Codex 暂不可用：${status.message}`)
                }
                if (args?.automation) {
                  const result = await applyAutomation(task, args.automation, actorSessionId)
                  if (result.warning) warnings.push(result.warning)
                }
                await board.flushNow()
                return { ok: true, task: await detailed(task), ...(warnings.length ? { warning: warnings.join('；') } : {}) }
              }
              case 'list': {
                const space = args?.space ? spaceBy(String(args.space)) : board.space()
                if (!space) return fail(`找不到空间：${args.space}`)
                const state = board.list()
                const tasks = state.tasks.filter(task => task.spaceId === space.id)
                const counts = Object.fromEntries(COLUMNS.map(column => [column, tasks.filter(task => task.column === column).length]))
                const index = await automationIndex()
                return {
                  ok: true,
                  space: { id: space.id, name: spaceLabel(space) },
                  activeSpaceId: state.activeSpaceId,
                  spaces: state.spaces.map(entry => ({
                    id: entry.id,
                    name: spaceLabel(entry),
                    cards: state.tasks.filter(task => task.spaceId === entry.id).length,
                  })),
                  counts,
                  tasks: tasks.map(task => compact(task, index.get(task.automation?.scheduleId))),
                }
              }
              case 'spaces': {
                const state = board.list()
                return {
                  ok: true,
                  activeSpaceId: state.activeSpaceId,
                  spaces: state.spaces.map(entry => ({
                    id: entry.id,
                    name: spaceLabel(entry),
                    cards: state.tasks.filter(task => task.spaceId === entry.id).length,
                  })),
                }
              }
              case 'addSpace': {
                const result = board.addSpace(args?.name || args?.title)
                if (!result.ok) return fail(result.error)
                await board.flushNow()
                return { ok: true, activeSpaceId: board.activeSpaceId, space: { id: result.space.id, name: spaceLabel(result.space) } }
              }
              case 'update': {
                const task = board.find(id)
                if (!task) return fail('任务不存在')
                const overlong = noteOverflow(args?.note)
                if (overlong) return fail(overlong)
                if (args?.executor !== undefined && args.executor !== task.executor) {
                  const switched = await switchExecutor(task, args.executor)
                  if (!switched.ok) return fail(switched.error)
                }
                if (args?.workspace !== undefined) {
                  const picked = await settleWorkspaceText(args.workspace)
                  if (!picked.ok) return fail(picked.error)
                  if (workspaceChanged(task, picked.value)) {
                    if (task.running) return fail('这张卡正在执行，结束或停止后再换工作区')
                    board.update(id, { ...workspaceFields(picked.value), sessionId: null })
                  } else {
                    board.update(id, workspaceFields(picked.value))
                  }
                }
                board.update(id, withoutWorkspace(args ?? {}))
                const result = await applyAutomation(task, args?.automation, actorSessionId)
                await board.flushNow()
                return { ok: true, task: await detailed(task), ...(result.warning ? { warning: result.warning } : {}) }
              }
              case 'move': {
                const task = board.move(id, args?.column)
                if (!task) return fail('任务不存在或列无效')
                await board.flushNow()
                return { ok: true, task: compact(task) }
              }
              case 'remove': {
                const task = board.find(id)
                if (!task) return fail('任务不存在')
                if (task.executor === 'codex' && codex.isBusy(task.id)) codex.stop(task.id)
                if (task.automation?.scheduleId) {
                  const result = await deleteSchedule(task.automation.scheduleId)
                  if (!result.ok) return fail(`自动化任务没有删除：${result.error}`)
                }
                return board.remove(id) ? { ok: true, removed: id } : fail('任务不存在')
              }
              case 'run': {
                const task = board.find(id)
                if (!task) return fail('任务不存在')
                const here = args?.here === true && exec?.agent?.id ? String(exec.agent.id) : ''
                if (here && task.executor === 'codex') return fail('Codex 卡不能在当前会话里执行')
                const result = here ? await dispatch(task, { sessionId: here }) : await runNow(task)
                return { ...result, task: await detailed(board.find(id)) }
              }
              case 'agent': {
                const status = await codex.detect()
                return { ok: true, agent: { status: { ...status }, config: codex.configSnapshot() } }
              }
              case 'result': {
                const task = board.find(id)
                if (!task) return fail('任务不存在')
                return {
                  ok: true,
                  id: task.id,
                  title: task.title,
                  spaceId: task.spaceId,
                  column: task.column,
                  progress: task.progress,
                  sessionId: task.sessionId,
                  executor: task.executor,
                  codex: { ...task.codex },
                  workspaceId: task.workspaceId,
                  workspacePath: task.workspacePath,
                  workspaceTitle: task.workspaceTitle,
                  automation: compactAutomation(task.automation, (await automationIndex()).get(task.automation?.scheduleId)),
                  result: task.result,
                  error: task.error,
                }
              }
              default:
                return fail(`未知操作：${action || '（空）'}`)
            }
          },
        }),
        'task-board: task_board tool',
      )
    ctx.effect(
      () =>
        ctx.get('systemPrompt')?.section({
          name: 'task-board',
          order: 60,
          text: 'The user keeps a kanban task board in the sidebar. When they ask to put a task on the board, check the board, or start a card, use the task_board tool rather than inventing another format. A card can also repeat automatically: pass the automation parameter when adding or updating it. To run a card in a particular workspace, pass that workspace id, path, or title as the workspace parameter. The board is split into spaces and each space is isolated: add and list default to the active space, pass the space parameter (id or name) to target another one, and use action "spaces" or "addSpace" to inspect or create spaces.',
        }),
      'task-board: prompt section',
    )
  }

  // Codex：启动恢复 + 插件内自动化的定时检查（DSH 卡仍由宿主 schedule 驱动）。
  ctx.effect(() => {
    const tickMs = Math.max(250, Number(process.env.TASK_BOARD_TICK_MS) || 30_000)
    const timer = setInterval(() => {
      void automationTick()
    }, tickMs)
    timer.unref?.()
    // 空间队列的兜底推进：事件与结束回调已经覆盖大多数情况，这里防漏。
    const queueMs = Math.max(250, Number(process.env.TASK_BOARD_QUEUE_TICK_MS) || 2_000)
    const queueTimer = setInterval(() => {
      if (board.spaces.some(space => space.queue?.active)) void queueTick()
    }, queueMs)
    queueTimer.unref?.()
    void bootCodex()
    return () => {
      clearInterval(timer)
      clearInterval(queueTimer)
      void codex.dispose()
    }
  }, 'task-board: codex runtime')
}

function compactAutomation(automation, runtime) {
  if (!automation) return null
  return {
    engine: automation.engine,
    scheduleId: automation.scheduleId,
    active: automation.active !== false,
    frequency: automation.frequency,
    time: automation.time,
    weekdays: Array.isArray(automation.weekdays) ? [...automation.weekdays] : [],
    rrule: automation.rrule,
    nextAt: runtime?.nextAt ?? automation.nextAt ?? automation.runtime?.nextAt ?? null,
    lastFiredAt: automation.lastFiredAt ?? null,
    error: automation.error || '',
  }
}

function compact(task, runtime) {
  return {
    id: task.id,
    title: task.title,
    note: task.note,
    tag: task.tag,
    spaceId: task.spaceId,
    column: task.column,
    progress: task.progress,
    phase: task.phase,
    running: task.running === true,
    steps: task.steps,
    source: task.source,
    sessionId: task.sessionId,
    executor: task.executor,
    codex: { ...task.codex },
    workspaceId: task.workspaceId,
    workspacePath: task.workspacePath,
    workspaceTitle: task.workspaceTitle,
    automation: compactAutomation(task.automation, runtime),
    result: task.result,
    error: task.error,
    updatedAt: task.updatedAt,
  }
}
