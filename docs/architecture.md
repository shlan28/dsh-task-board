# 实现

## 半片结构

| 路径 | 作用 |
|---|---|
| `src/host.js` | Host 半片：`/task-board/*` 接口、会话派发、定时任务对接、`task_board` 工具、提示词段落 |
| `src/media.js` | 说明图片：字节嗅探、落盘、按名读回、引用提取与孤儿清理（可单测） |
| `src/board.js` | 看板数据层：任务折叠、进度与结果、自动化配置、执行者字段、持久化（纯 JSON，可单测） |
| `src/calendar.js` | 日程校验与加载归一：墙钟日期、当天分钟、标题/说明上限（纯函数，可单测） |
| `src/codex.js` | Codex 运行时：本机检测、`agent.json` 配置、ACP 运行队列、事件折叠 |
| `src/acp.js` | ACP stdio 客户端（零依赖 NDJSON JSON-RPC） |
| `src/rrule.js` | 时区感知的 RRULE 求值（每小时 / 每天 / 每周），给 Codex 卡自动化算下一次执行 |
| `client/` | 浏览器半片：侧栏入口、看板面板、日历周视图、弹窗、拖拽、样式、i18n |
| `dist/client.js` | 构建产物（esbuild 打包，`react` 由宿主提供），安装时直接使用 |
| `cordis.patch.yml` | bundle patch，向 profile 插入 `task-board` 这一行 |
| `locale/` | 插件在插件管理页里的标题与描述 |

Host 半片通过 `ctx.get(...)` 可选依赖宿主服务：`sessionController`（建会话/派发）、`schedule`（定时任务）、`tools`（注册 `task_board` 工具）、`systemPrompt`（提示词段落）、`workingDirectory`（会话目录）、`workspaceRegistry`（工作区）。缺服务时功能降级而不是崩溃（例如没有 `schedule` 就没有自动化）。

## 派发与进度折叠

1. 手动派发：`dispatch()` 复用卡片已有会话，没有就按卡片绑定的工作区新建（`openSession(task)`，见下）；
2. 把卡片写成提示词（`buildPrompt`）塞进会话；
3. 宿主 `session/event` 把 `turn/start`、`tool/call`、`assistant/message`、`turn/end` 折算成进度、阶段与结果；
4. `turn/end` 且正常完成 → 进「待验收」，最后一次助手文本存为「最新结果」。
5. 验收（`accept`）：普通卡进「已完成」；**自动化卡回到「待办」**（周期任务没有终态），进度归零，定时规则与上一轮结果都保留。

## 工作区绑定

- 卡片可选地记录 `workspaceId` / `workspacePath` / `workspaceTitle`，三个都为空就跟随宿主默认目录；`workspacePath` 是真正用来建会话的目录。
- `workspaceOf(task)` 每次派发时按 `workspaceRegistry.list()` 重新解析：id 命中优先，其次按路径匹配，注册表里没有这条记录时直接用保存的路径（工作区被移除后卡片还能继续跑）。
- `openSession(task)`：有工作区 → `create({ workspaceId })`，失败退 `create({ cwd })`；没有工作区 → 原来的默认目录逻辑（默认目录匹配的工作区，否则第一个工作区，最后 `cwd`）。
- 换工作区会清空卡片的 `sessionId`，下一次执行在新目录里新建会话；正在执行的卡不允许换（避免运行中会话和卡片标签对不上）。
- `task_board add` 没给 `workspace` 时，若发起会话的目录正好是某个已注册工作区，自动绑到那个工作区。

## 空间隔离

- `board.json` 升到 `version: 2`，多了 `spaces` 与 `activeSpaceId`，每张卡片带 `spaceId`。默认空间的 id 固定为 `default`，名称不落盘（空串），界面按语言显示「默认空间 / Default space」，所以切换界面语言不会改用户数据。
- 读取旧文件时补默认空间：没有 `spaceId` 的卡片回落默认空间，失效的 `spaceId` / `activeSpaceId` 也回落默认空间；迁移后 `touch()` 一次，把文件落盘成新版本，不会每次启动都重新迁移。
- `Board` 的空间操作：`addSpace`（空名、与默认空间同名、重名都拒绝，创建后切到新空间）、`removeSpace`（默认空间不可删，空间里的卡片移回默认空间后才删除空间）、`selectSpace`（写 `activeSpaceId`）。`add` 缺省写当前空间，`clearDone` 只清指定空间（缺省当前空间）。
- 接口：`GET /task-board/state` 额外返回 `spaces`、`activeSpaceId`、`spacesRevision`；`POST /task-board/op` 新增 `addSpace` / `removeSpace` / `selectSpace`，`add` 接受 `spaceId`，`clearDone` 接受 `spaceId`。
- `task_board` 工具新增 `space` 参数（`add` / `list`，空间 id 或名称，缺省当前空间）与 `spaces`（列空间和各自卡片数）、`addSpace`（新建空间）动作；`list` 只返回目标空间的卡片，`compact` 输出带 `spaceId`。
- 面板按 `activeSpaceId` 过滤：列计数、`tags`、搜索、`全部 / 进行中 / 待验收` 筛选、「清空已完成」都只算当前空间；切换空间由 Host 落盘，所以刷新页面或多个标签页看到的当前空间一致。
- 会话事件折叠（`applyEvent`）不分空间：卡片在别的空间里后台执行时进度照常折叠，切回去就能看到。

## 空间队列

- 空间对象带可选的 `queue`：启动瞬间按 `tasks` 数组顺序（面板从上到下）拍下「待办 + 无自动化 + 未在执行」
  的卡，随后只消费这份快照；运行期间新加的待办不会自动加入。
- `startQueue` / `stopQueue` / `queueNext` / `queueRelease` 都在 `Board` 里维护并随空间落盘；
  `stopQueue` 只停后续派发，正在跑的卡继续跑完。
- Host 的 `queueTick()` 逐空间推进：当前卡还在 `running` 就等；结束后成功进「待验收」的卡自动
  `accept()` 到「已完成」，失败或被退回的卡保留原位并把原因写进 `queue.error`；然后派发下一张。
  被删除、被挪走、被停止的卡直接跳过。
- 触发点：`session/event` 的 `turn/end`、Codex 的 `onTaskFinished`、手动 op 之后、每 2 秒的兜底定时器
  （`TASK_BOARD_QUEUE_TICK_MS`），以及插件启动时恢复未结束的队列。
- 定时任务卡不进入队列：它们有自己的调度，验收后还会回到待办，混进来会互相抢跑。
- 面板页头空间下拉右侧是队列按钮：空闲时显示可执行卡数，运行中显示进度并只停后续派发；
  结束/停止/带错误结束用 Toast 反馈。

## 卡片排序

- 面板按 `Board.tasks` 数组顺序渲染，数组顺序就是展示顺序；`order` 字段只用于新增卡片的排序编号，
  排序后统一重编号成 `1..n`。
- `Board.reorder(id, targetId, position)` 把卡片插到目标卡前/后，`targetId` 为空表示移到该列末尾；
  跨列拒绝（换列仍走 `move`），拖到自己身上是空操作。
- 面板把拖拽经过的卡片分成上下两半，显示插入线，松手调用 `POST /task-board/op reorder`；
  目标在别的列时不拦截，事件继续交给整列的 `move`。
- 空间队列拍快照时直接读取数组顺序，所以拖动排序会改变一键排队的执行顺序。

## 日历与周视图

- 数据：`board.json` v6 的 `events` 一条为 `title` / `note` / `date`（开始日期 `YYYY-MM-DD`）/ `endDate`
  （结束日期，缺省等于 `date`）/ `start` / `end`（当天分钟；同日要求 `start < end`，跨天时结束日可为 00:00）/
  `taskId` / `createdAt` / `updatedAt`。日程是本地墙钟语义，不存时间戳，周网格和校验都只做整数运算。
- 迁移：v4/v5 缺 `events` 或 `endDate` 时补空/补开始日期并升 v6；非法条目加载时丢弃，`taskId` 指向不存在任务的自动清空；
  迁移/自愈都会 `touch()` 把文件落成 v6。
- 接口：`GET /task-board/state` 多返回 `events`；`POST /task-board/op` 新增 `addEvent`（可带 `createTask`）、
  `updateEvent`、`removeEvent`、`eventToTask`。说明上限沿用 20000 字，`taskId` 只由关联操作写入。
- 关联：从日程建任务时把标题/说明复制成所选空间的「待办」（默认当前空间），再写回 `event.taskId`；一条日程只关联一个任务。
  删任务（含「清空已完成」）时 `Board` 自动解绑，删日程不动任务；不做双向同步。
- 客户端：视图偏好存 `localStorage`（`task-board:view`），不写 `board.json`；日历全局一份，不跟空间隔离。
  页头 tab 用 `role="tablist"`，日历模式隐藏空间 / 排队 / 任务筛选 / 搜索 / 新建任务 / Codex 图标。
- 周网格：周一起始、0–24 点；小时高度 `clamp(bodyHeight / 16, 38, 56)`，初始滚到 8:00，窗口变化按顶部
  时间锚回去；只画水平线（整点稍深、半点极淡），不画日列竖线、不给卡片外框；日列头居中并 sticky 在滚动容器
  顶部，和正文共用同一列宽与滚动条，避免今天列上下阴影左右错位。跨天日程由 `daySegments` 按天切成片段后交给
  `layoutDay` 分组分列：中间全天段居中显示「跨天」，结束日的片段内容贴底，重叠仍按当天可见区间计算。
- 日程块：无描边、半透明底色 + 左侧 3px 色条；未关联显示「＋ 任务」（打开只选空间的创建任务弹窗，不打开日程编辑），已关联显示打开任务的图标；说明是纯文本，
  不接图片上传（避免把图片孤儿清理扩散到日历）。


### Mac 日历导入、导出与显示筛选

- Host 在 macOS 上提供授权、清单、预览、确认四个 `/task-board/op` 动作，沿用宿主鉴权，并校验 JSON 和请求来源。Host 通过 Launch Services 启动发布包内的无窗口助手，让助手以独立应用身份请求 EventKit 权限。每次调用使用仅当前用户可访问的临时目录传回 JSON，助手完成后退出，Host 清理目录。调用设超时和数据上限。
- 预览按日期、所选日历和候选日程计算确认令牌。确认时重查数据与权限，再串行执行批次。Board 按来源日历及实例标识去重，并按导出目标保存外部事件的本地标识。助手逐条返回写入结果，已收到的成功项即使批次中断也可登记。
- 快照给客户端提供已保存的来源日历标识和名称。周视图与页头共用同一份筛选结果。展示偏好在 `task-board:calendar-filter` 保存，`null` 代表显示全部，空数组代表未选择。导入与导出始终使用弹窗选择及 Host 中的数据。

## 手动改状态

- 拖拽换列和详情抽屉里的「状态」分段按钮都走 `POST /task-board/op move` → `Board.move`，客户端只有这一条换列路径。
- 详情只发 `{ op: 'move', id, column }`，用 Host 返回的 state 刷新；自动化卡的暂停/恢复仍由 Host 的 `syncAutomationByColumn` 处理，`warning` 按错误 Toast 提示。
- 运行中的卡也能改状态：`fold()` 的 `turn/end` 在卡片已经是「已完成」时保持完成，不会被跑完的结果拽回「待验收」。

## 已完成精简视图

- 已完成卡只渲染两行：标题（单行省略）和完成时间 + 标签；仍是可点击、可拖拽的卡片。
- 已完成列头下有日期筛选（今天 / 最近 7 天 / 最近 30 天 / 全部，默认最近 7 天），按
  `finishedAt ?? updatedAt` 过滤，计算在 `client/done-range.js`；列计数显示筛选后的数量，
  筛选行显示该空间已完成总数。
- 筛选只影响展示，「清空已完成」仍清空该空间全部已完成卡。

## Codex 执行者

- 卡片新增 `executor: 'dsh' | 'codex'`，默认 `dsh`；旧 `board.json`（v2）读取时补 `dsh` 并升到 v3。
- Codex 卡不建 DSH 会话：`dispatch` 进 `CodexAgent` 的运行队列（默认并发 1，其余排队），启动适配器
  `npx -y @agentclientprotocol/codex-acp`。检测到的本机 Codex 路径会作为 `CODEX_PATH` 传给适配器（npx 缓存里
  自带的 codex 可能缺平台依赖），`INITIAL_AGENT_MODE` / `CODEX_CONFIG` 由 `agent.json` 注入；默认模型在
  `session/new` 之后通过 ACP `session/set_config_option` 应用。
- ACP 握手：`initialize` → `session/new { cwd: workspace }` → `session/prompt(buildPrompt)`；`session/update` 里的
  thought / tool_call / agent_message_chunk 折成 `board.markCodex*`，复用与 DSH 相同的阶段与进度；`stopReason` 决定
  待验收 / 待办 / 错误。
- `session/request_permission` 默认自动批准（优先 `allow_once`），沙箱由 Codex 自己执行；关闭自动批准时一律拒绝。
- 停止：`session/cancel` → 3s 后关闭连接；45 分钟看门狗兜底；插件卸载或宿主重启时子进程被杀，启动时把仍在
  `running` 的 Codex 卡标成「运行中断」。
- 检测与测试：解析 Codex 路径后跑 `--version` / `login status`；测试连接只做 `initialize` + 临时 `session/new`，
  不发送提示词。配置存 `$DSH_HOME/task-board/agent.json`，不存密钥。

## 自动化双引擎

- `automation.engine`：`dsh` 走宿主 `schedule`；`board` 走插件内调度，只用于 Codex 卡（DSH 定时任务只能投递到会话）。
- `board` 引擎把 `rrule`、`nextAt`、`lastFiredAt` 存在卡片里，插件每 30 秒检查一次到期卡，交给 Codex 队列后
  用 `src/rrule.js` 算下一次；停机错过的发生点只补一次。
- 暂停 / 恢复只改 `active`；「已完成」列暂停、「待办/进行中」恢复，与 DSH 卡一致。
- 切换执行者时自动迁移：DSH → Codex 删除定时任务、按同一规则建 `board` 自动化；Codex → DSH 反过来建定时任务。
  规则里出现不支持的部件（如 `FREQ=MINUTELY`、`BYMONTH`、`COUNT`）时拒绝切换并提示。
- 兼容：旧自动化没有 `engine`，按「有 `scheduleId` 就是 dsh」处理。

## 自动化投递链路

- 卡片上的自动化由 DSH 内置 `schedule` 服务承载（不自己维护定时器），规则用 RRULE：`DTSTART;TZID=<zone>:20260101THHMM00` + `RRULE:FREQ=...`。
- 目标用 `new_once`：创建时预留一个会话 id 存进卡片的 `automation.reservedSessionId`，到点由定时任务在**同一个会话**里投递提示词。投递目录取卡片工作区，没有就用 `automationDirectory(actorSessionId)`（发起操作的会话目录 → 第一个工作区 → 默认目录）。
- 卡片工作区变了：`schedule.edit` 的 patch 带 `target: { kind: 'new_once', create: { cwd } }` 把定时目标改到新目录，返回的 entry 里新的预留会话 id 写回卡片；`automation.targetPath` 记住当前投递目录，用来判断是否真的需要改。
- 看板监听 `session/event`：来自预留会话的 `turn/start` 说明这一轮自动执行开始，卡片接管会话（写入 `taskId.sessionId`）、切到「进行中」并记录 `lastFiredAt`，后续进度照常折叠；上一轮结束后再来的 `turn/start` 视为新一次执行，进度重置。
- 「下次执行」来自 `schedule.catalog()`，本地缓存 1.5 秒，`schedule/changed` 时失效；状态变化通过 `schedulesRevision` 通知客户端刷新。
- 暂停/启用/改规则走 `schedule.edit`，取消自动化走 `schedule.edit` 删除任务；删卡会级联删除对应定时任务。
- 「已完成」对自动化卡是**停表**而不是终点：手动拖进「已完成」会暂停对应定时任务，拖出时自动恢复（`syncAutomationByColumn`）。否则下一轮到点会把卡从「已完成」拽回「进行中」，跑完落到「待验收」，看起来像自己复活。

## 说明插图

- 存储：图片按字节存到 `$DSH_HOME/task-board/images/img_<base36 时间><随机>.png|jpg|gif|webp`（权限 `600`），
  说明文本里只留 Markdown 标记 `![alt](/task-board/image/<name>)`，`board.json` 不存二进制。
- 接口：`POST /task-board/image` 收原始字节（不信任请求类型，用文件头判断 PNG / JPEG / GIF / WebP，
  拒绝 SVG；单张上限 8 MB，超过 413），返回 `{ url, name, mime, bytes }`；`GET/HEAD /task-board/image/<name>`
  流式返回，带 `nosniff` 与长缓存头。
- 鉴权与跨站：图片路由和其他接口一样先过 `connection.requestRejection`（浏览器 cookie），上传另外检查
  `sec-fetch-site`；文件名只接受插件生成的格式，挡目录穿越。
- 渲染：`client/note.js` 切分说明为文本段与图片段，只认插件自己的 `/task-board/image/img_*` 地址（外链保持纯文本，
  避免跟踪像素与注入面）；`NoteBody` 按段渲染，卡片列表和搜索用 alt 文本预览。
- 编辑：`NoteField` 复用同一个文本域，支持文件选择、剪贴板粘贴和拖放，上传完成后把标记插到光标处；新建表单和
  详情共用。
- 清理：删卡和「清空已完成」后扫描剩余卡片说明，删除超过 10 分钟仍无人引用的图片；上传后放弃建卡会留下孤儿文件。

## 数据与持久化

- 卡片、空间与日程：`$DSH_HOME/task-board/board.json`（`version: 6`，含 `spaces`、`activeSpaceId`、`tasks[].spaceId`、`spaces[].queue`、`events[].endDate`），`Board` 类在内存里维护，`touch()` 攒 250ms 后原子写（临时文件 + rename）；卡片里的工作区字段、`automation.targetPath` 和日程的 `taskId` 一起持久化，旧文件缺这些字段按空处理。
- 说明图片：`$DSH_HOME/task-board/images/`，文件名与说明里的 `/task-board/image/...` 一一对应，不进 `board.json`。
- 自动化规则：`$DSH_HOME/storages/schedule.json`，属于 DSH 定时任务服务。
- 工作区列表不落盘：每次 `/task-board/state` 从 `workspaceRegistry.list()` 现读，客户端把 `workspacesRevision` 算进刷新指纹。
