# dsh-task-board

[![npm](https://img.shields.io/npm/v/dsh-color-task-board.svg)](https://www.npmjs.com/package/dsh-color-task-board)
[![build](https://github.com/shlan28/dsh-task-board/actions/workflows/build.yml/badge.svg)](https://github.com/shlan28/dsh-task-board/actions/workflows/build.yml)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

DeepSeek Harness 的侧栏任务看板。任务卡可以派发到自己的会话里执行，也可以交给本机 Codex（ACP）执行；看板实时折叠进度，执行完把结论收回来，也能按计划自动重复执行。

![任务看板](docs/images/task-board.png)

## 功能

- **四列看板**：待办、进行中、待验收、已完成。拖拽换列，卡片上有标签、进度条和执行阶段。
- **标题不折叠**：卡片标题、已完成小卡标题、详情头区标题都按可用宽度换行，长标题完整显示，不再被截成一行或两行省略号。
- **空间隔离**：可以新建多个空间，右上角下拉切换；每个空间只看得到自己的卡片，列计数、搜索筛选、清空已完成都按当前空间算。初始是「默认空间」，旧数据自动归入其中。
- **日历周视图**：页头可以切换「任务看板 / 日历」。日历按周展示（周一到周日，0:00–24:00，默认停在 8:00，向上滚能看到凌晨），半小时只有很淡的分割线、不写时间文字；点空白时段新建日程，日程可以只进日历，也可以建时勾选「同时创建为任务」并选择目标空间，或点日程块上的「＋ 任务」补建（会弹出一个只选空间的创建弹窗）。支持跨天：开始和结束日期可以不同，周视图会按天切成连续片段，中间的全天段显示「跨天」。今天的列和当前时间会高亮。
- **拖动换列与排序**：卡片可以拖到别的列换状态；在同一列里拖到另一张卡的上半/下半，就能插到它前面/后面，拖到列尾空白处排到最后。顺序会保存，刷新后不变。
- **空间一键排队**：空间下拉右侧的「按顺序执行待办」会把当前空间的待办卡按从上到下的顺序逐张执行；点击后先弹二次确认（防误点），确认后成功的卡自动验收进「已完成」，失败的卡留在「待验收」等处理，队列继续下一张。运行中显示进度，也可以停止后续派发。定时任务卡不进入队列。
- **已完成精简视图**：已完成卡改成小卡（标题 + 完成时间/标签，标题长了就换行）；列头下可按「今天 / 最近 7 天 / 最近 30 天 / 全部」筛选，默认最近 7 天，历史记录不再铺满整列。
- **两种执行者**：每张卡可以选「DSH 会话」或「Codex (ACP)」。DSH 卡会新建（或复用）会话并把卡写成提示词；Codex 卡由插件启动 `@agentclientprotocol/codex-acp`，通过 ACP 调用本机 Codex CLI，在卡片工作区里执行。两种执行者的进度、步骤、停止、结果回收走同一套看板语义。
- **Codex 配置**：页头「新建任务」右侧的 agent 图标打开配置弹窗：检测本机 Codex 路径/版本/登录状态、测试 ACP 连接、设置默认模型、运行权限（只读 / 工作区可写 / 完全访问）与自动确认工具调用。
- **按工作区执行**：新建或详情里可以给卡片指定工作区，▶ 和定时执行都会在那个目录里新建会话；不指定就跟随宿主默认目录。工作区被移除后，卡片继续用保存的路径。
- **标题与说明可改**：详情头区点铅笔就能改标题，点「修改说明」改说明，建卡时没写的说明也能补；保存后卡片展示、下一轮派发的提示词（以及定时任务的标题/提示词）都用新内容，标题上限 200 字、说明 20000 字。说明里可以插入图片：点「插入图片」选文件，或直接粘贴截图、把图片拖进文本框，支持 PNG / JPEG / GIF / WebP，单张最多 8 MB。
- **状态手动可调**：除了把卡片拖到别的列，详情里的「状态」分段按钮也能直接把卡片切到待办 / 进行中 / 待验收 / 已完成，和拖拽走同一个 `move` 接口；自动化卡进「已完成」仍会暂停定时任务，移出后自动恢复，详情里会提示这一点。
- **自动化任务**：新建任务时切到「定时执行」，按每小时、每天或每周（可多选星期几）重复。DSH 卡由 DSH 定时任务投递到会话；Codex 卡由插件按同一规则自己调度（不用建 DSH 会话）。执行结果照常进「待验收」，验收后**回到待办**等下一轮——周期任务没有终态。切换执行者会自动迁移自动化，不需要重建规则。卡片和详情里会显示规则与下次执行时间，可以暂停、启用、改规则或取消自动化。
- **结果回收**：任务结束自动进「待验收」，最后一次助手回复存为「最新结果」。验收时，普通卡进「已完成」，自动化卡回到「待办」并保留规则与上一轮结果。
- **会话里加卡**：任意会话里的 agent 都能调用 `task_board` 工具加卡、查卡、改卡、派发或读结果。
- **打开会话**：卡片和详情里都能直接跳到执行它的会话。
- **跟随宿主**：中英文案走 DSH locale，颜色走 `--dsw-alias-*` 主题 token，明暗主题通用。

## 安装

要求 DSH `>=0.2.1-rc.5 <0.3.0`、Node `>=20`。仓库里已经带好构建产物 `dist/client.js`，安装时不需要构建。

用 Codex 执行者还需要：

- 本机安装 Codex CLI（`codex --version` 可运行）并已登录（`codex login`）；
- 能访问 npm（首次运行会用 `npx -y @agentclientprotocol/codex-acp` 拉取 ACP 适配器），或者预装 `codex-acp` 并在配置弹窗的「高级」里填本地命令；
- 模型要选账号支持的：Codex 自己的默认模型可能不被当前账号支持（例如报 `model_not_found`），在弹窗「默认模型」里填一个可用的（如 `gpt-6-sol`）即可；
- 网络与模型调用由 Codex CLI 自己负责，看板不保存任何密钥。

### 从 npm 安装（推荐）

包名：**`dsh-color-task-board`** · [npm 页面](https://www.npmjs.com/package/dsh-color-task-board)

在 DSH 的「插件」页安装外部 bundle，把包名填进去：

```text
dsh-color-task-board
```

需要固定版本时写成 `dsh-color-task-board@0.3.0`。也可以用 `dsh` CLI 安装到某个 profile：

```bash
dsh plugin --profile desktop add dsh-color-task-board
```

### 从 GitHub 安装

在插件页填 pnpm spec：

```text
github:shlan28/dsh-task-board
```

或者用完整仓库地址 `https://github.com/shlan28/dsh-task-board`。

### 本地开发安装

安装本目录的**绝对路径**，profile 里会以 `link:` 依赖指向它，改代码不用重新发布：

```bash
git clone https://github.com/shlan28/dsh-task-board.git
cd dsh-task-board
npm install
node scripts/build.mjs
```

安装、更新、卸载与数据位置的完整说明见 [docs/deploy.md](docs/deploy.md)。

## 使用

1. 点侧栏的看板图标进入面板。右上角的空间下拉默认是「默认空间」，可以「新建空间」或在空间之间切换；「新建任务」建在当前空间里。
2. 想清理空间，就在下拉里点空间右侧的删除按钮：该空间的卡片会移到默认空间，不会丢数据。
3. 想让这张卡自己跑，就在新建面板里把「自动化」切到「定时执行」，选频率、时间（每周再选星期几）后创建。
4. 想让它跑在某个项目里，就在「工作区」下拉里选目标工作区（默认目录 = 跟随宿主）。
5. 想用 Codex，先在新建/详情里把「执行者」切到 Codex (ACP)，再点 ▶。页头的 agent 图标可以检测本机 Codex、测试连接和调整运行权限；详情里能看到执行阶段、Codex 会话、最新结果，也能停止、验收、退回待办或删除。
6. 详情头区的铅笔可以改标题（回车保存，Esc 取消），「说明」区块可以随时改说明（空说明也有「补充说明」入口），说明里可以点「插入图片」选图，也可以直接粘贴截图或把图片拖进编辑框；「状态」区块的四颗按钮可以把卡片直接切到待办 / 进行中 / 待验收 / 已完成，「工作区」区块可以随时换工作区（执行中的卡要先停），「自动化」区块可以看下次执行时间、暂停 / 启用、修改规则、取消自动化。
7. 在任意会话里说「把 XX 加到看板」或「每天 9 点检查部署」，agent 会调用 `task_board` 建卡，`automation` 参数负责定时规则，`workspace` 参数负责工作区，`space` 参数负责空间。
8. 想调整同一列里的上下顺序，把卡片拖到另一张卡的上半/下半即可；拖到列尾空白处排到最后。队列按你排好的待办顺序执行。
9. 想一次跑完当前空间的待办，点空间下拉右侧的 ▶「按顺序执行待办」，在确认弹窗里核对卡片数后点「开始」：队列会串行派发，成功的卡自动进「已完成」，失败的留在「待验收」。运行中按钮显示进度，再点一下只停后续派发，正在跑的卡会跑完。
10. 「已完成」列默认只看最近 7 天，列头下的下拉可以切今天 / 7 天 / 30 天 / 全部；「清空已完成」仍然清空当前空间的全部已完成卡。
11. 页头的「日历」切到周视图：点空白时段建日程，勾选「同时创建为任务」并选好空间，会同时建一张该空间的待办卡；已有日程块上的「＋ 任务」会弹出只选空间的创建弹窗；关联后按钮变成打开任务的图标。要建跨天日程，把弹窗里的「结束日期」改到开始日期之后即可，中间的全天会显示成一整段「跨天」并出现在每一天。
12. 用「显示日历」按名称搜索、多选 Mac 来源日历，也可单独显示或隐藏「看板日程」。选择保存在当前浏览器，默认显示全部。
13. 看板运行在 Mac 上时，用「导入 / 导出」选日历和日期范围，预览后确认。首次使用点击「连接 Mac 日历」，由随包分发的 Task Board Calendar 助手请求系统日历授权。助手按需启动并在操作结束后退出。导入跳过全天日程，重复日程按区间内实例写入；提醒、位置和受邀人等扩展字段省略。每次最多 366 天、1000 条，导出范围由弹窗指定。两侧的后续编辑各自保存。

`task_board` 工具的动作：`add`、`list`、`spaces`（列出空间）、`addSpace`（新建空间）、`update`、`move`、`run`（`here: true` 表示在当前会话执行，仅 DSH 卡）、`result`、`remove`、`agent`（查看 Codex 运行时状态）。`add` / `update` 接受 `executor: 'dsh' | 'codex'` 选择执行者。`add` 和 `update` 还接受 `automation`：`{ frequency: 'daily' | 'weekly' | 'hourly' | 'none', time: 'HH:MM', weekdays: ['MO', …], timeZone, active, rrule }`，以及 `workspace`：工作区 id、绝对路径或工作区标题（`''` 表示清除，缺省时停留在当前/默认目标）。`add`、`list` 接受 `space`：空间 id 或名称，缺省当前空间；`addSpace` 用 `name` 指定空间名。日历日程目前只通过面板管理，`task_board` 工具仍只操作任务（日程的 agent 工具排后续）。

## 数据

看板与日历数据保存在 `$DSH_HOME/task-board/board.json`（`version: 6`），是普通 JSON：`spaces` 是空间列表（每个空间带自己的 `queue` 队列进度），`activeSpaceId` 是当前空间，卡片各自带 `spaceId`、`executor` 与 Codex 运行信息，`events` 是全局日历日程（`date` + `endDate` + 当天 `start` / `end` 分钟 + 可选的 `taskId`）。视图偏好存在浏览器 `localStorage`，不写进 `board.json`。Codex 运行参数在 `$DSH_HOME/task-board/agent.json`。说明里插入的图片存在 `$DSH_HOME/task-board/images/`，说明文本里只记 `/task-board/image/...` 地址，不把图片塞进 JSON；删卡与「清空已完成」后会清理不再被引用的图片。不写会话日志，不改 profile 配置。

自动化规则交给 DSH 自带的定时任务服务保存（`$DSH_HOME/storages/schedule.json`），卡片里只存任务 id、规则和预留会话。所以这张卡也会出现在 Harness 的「自动化任务」页面里；在那边停用或删除，看板卡片会显示为已暂停 / 没有后续执行。

## 开发

```bash
npm install              # 只在构建时需要 esbuild
node scripts/build.mjs   # 产出 dist/client.js
npm run watch            # 监听 client/
```

- 只改 `client/`：重新构建后刷新页面。
- 改 `src/`（Host 半片）：需要先移除 bundle 再安装一次，Harness 才会加载新的 Host 代码。
- CI 会校验提交的 `dist/client.js` 与 `client/` 源码一致，改完记得一起提交。

## 文档

- [docs/index.md](docs/index.md) — 文档索引与项目结构
- [docs/deploy.md](docs/deploy.md) — 部署与更新
- [docs/release.md](docs/release.md) — 发布新版本
- [docs/architecture.md](docs/architecture.md) — 实现说明
- [docs/plans/](docs/plans/) — 方案与计划

## License

[MIT](LICENSE)
