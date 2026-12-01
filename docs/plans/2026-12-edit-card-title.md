# 卡片标题：详情里可以原位改

> 状态：已实施（2026-12-01）。紧接 [2026-12-edit-card-description.md](2026-12-edit-card-description.md)：说明能改了，标题还只能在新建立时填一次，写错字仍然要删卡重建。

## 原来改不了在哪

数据层和接口早就支持，缺口依然在浏览器半片：

| 层 | 现状 |
|---|---|
| `src/board.js` | `update()` 处理 `patch.title`：`task.title = text(patch.title, 200) || task.title` |
| `src/host.js` | HTTP `update` 与 `task_board` 工具的 `update` 都把 `title` 透传；工具 `add` 会拦空标题 |
| `client/ui.jsx` | `Modal` 的标题是只读 `h2`，头区只有关闭按钮，没有可放编辑动作的位置 |
| `client/app.jsx` | `DetailSheet` 直接把 `task.title` 交给 `Modal`，抽屉里没有任何改标题入口 |

## 改法

| 位置 | 改动 |
|---|---|
| `client/ui.jsx` | `Modal` 增加三个可选参数：`titleNode`（顶替 `h2` 的节点，用于原位编辑）、`actions`（头区右侧动作位，渲染在关闭按钮前）、`onEscape`（Esc 优先给编辑态用）；带 `titleNode` 时 dialog 用 `aria-label` 而不是指向已不存在的 `h2` |
| `client/app.jsx` | `DetailSheet` 增加 `titleEditing` / `titleDraft` / `titleSaving`；头区默认放铅笔（`Rename`），编辑态换成 ✓ / ✕；输入框 `maxLength=200`、回车保存；保存走 `actions.update(id, { title })`，成功后弹「标题已更新」 |
| `client/app.jsx` | `cancelEdits()`：Esc 在编辑标题 / 说明时只收起编辑器，不在编辑态时才关抽屉 |
| `client/icons.jsx` | 新增 `IconPencil` |
| `client/i18n.js` | 新增 `Rename` / `Title updated`（中英各一份） |
| `client/styles.css` | `.tb-dialog-head-actions`（头区动作位）与 `.tb-title-edit input`（顶掉 `h2` 的输入框） |
| `dist/client.js` | 重新打包（104.6 KB） |

设计取舍：

- **原位改，不另开弹窗**：标题就在抽屉头上，点铅笔原地变输入框，保存后头区直接显示新标题；再开一层对话框会让「改个错字」变成三次点击。
- **空标题前端禁存**：Host 对空标题是「静默保留旧值」（`text(...) || task.title`），如果放行，用户会点了保存却什么都没发生；前端禁用 ✓ 更诚实。
- **Esc 语义调整**：编辑中（标题或说明）按 Esc 先收起编辑器，不再把整个抽屉关掉——正在输入时误触 Esc 会连草稿一起丢；不在编辑态时 Esc 仍关抽屉。
- **200 字上限沿用 Host**：前端 `maxLength=200`，Host 侧 `text(title, 200)` 兜底切片（超长静默截断，正常路径走不到）。
- **定时任务跟着改**：DSH 引擎的自动化在每次 `update` 都会 patch 定时任务的 `title` 与 `prompt`（`applyAutomation` 既有逻辑），所以改标题后定时执行用的是新标题；Codex 引擎（插件内调度）每次触发都现读卡片，天然最新。

## 验证

- `npm test`：31 项全过（数据层未改）。
- `node scripts/build.mjs`：`dist/client.js` 104.6 KB；`node --check` 通过。
- jsdom 渲染检查（一次性脚本，未入库）：头区渲染标题 + 铅笔；点开输入框预填当前标题且 `maxLength=200`；清空为空格时 ✓ 禁用；输入新标题回车 → 发出 `{ op: 'update', id, title: 'Renamed card' }`，头区变新标题、弹「标题已更新」、编辑器收起；编辑中按 Esc 只收起编辑器、抽屉还在；✕ 取消不发请求；说明编辑回归通过。
- 真实 Host 检查（一次性脚本，未入库）：`update title` → 快照更新；空标题保留旧值；250 字标题截到 200；派发提示词变成「任务：新标题」且无旧标题残留；定时卡改标题后，定时任务标题与提示词同步刷新成「任务看板 · 第二轮标题」。

## 后续

- 标签仍不可改：改标签会牵到搜索、标签快捷条和筛选展示，另开卡做。
- `task_board` 工具的 `update` 已经支持 `title`，本轮没改工具描述（「Card title.」已经够用）。
