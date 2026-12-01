# 卡片说明：建卡之后可以在详情里改

> 状态：已实施（2026-12-01）。起因：卡片只在新建表单里填一次「说明」，建完就锁死；要改提示词或验收标准只能删卡重建。

## 原来为什么改不了

不是数据层缺能力，缺口全在浏览器半片：

| 层 | 现状 |
|---|---|
| `src/board.js` | `update()` 早就处理 `patch.note`（`text(patch.note, NOTE_MAX)`） |
| `src/host.js` | HTTP `update` 与 `task_board` 工具的 `update` 都把 `note` 透传给 `board.update` |
| `client/app.jsx` | `DetailSheet` 只把 `task.note` 当只读散文渲染：`task.note ? <section><h4>说明</h4><div class="tb-prose">…`，没有任何编辑入口；`note` 为空时整块**不渲染**，连补一条说明都做不到 |

所以详情里能换工作区、换执行者、改自动化规则，唯独「说明」只能看。这个 bug 修在 UI，接口与数据层不动。

## 改法

| 位置 | 改动 |
|---|---|
| `client/app.jsx` | `DetailSheet` 新增 `noteEditing` / `noteDraft` / `noteSaving` 三个状态，`startNoteEdit()` 用当前说明填草稿，`saveNote()` 走 `actions.update(id, { note })` |
| `client/app.jsx` | 「说明」区块改成常驻（不再随 `task.note` 消失）：只读时显示正文 + 「修改说明」（空说明时是「补充说明」），编辑时显示文本域 + 取消 / 保存 |
| `client/i18n.js` | 新增 4 条文案：`Edit description` / `Add description` / `No description yet.` / `Description updated`（中英各一份） |
| `client/styles.css` | 新增 `.tb-note-field textarea { min-height: 132px; font-size: 12.5px; line-height: 20px }`，长说明编辑时不至于只露三行 |
| `dist/client.js` | `node scripts/build.mjs` 重新打包（102.5 KB） |

设计取舍：

- **入口常驻**：说明为空时也渲染区块并给「补充说明」，顺手解决「建卡时忘写说明」那一半场景；否则空说明的卡仍然没有入口。
- **复用自动化编辑器的人体工学**：沿用 `tb-auto-block` / `tb-auto-head` / `tb-auto-actions`，不在详情里再开一层弹窗；点「修改说明」原地变成文本域，保存后原地收起。
- **只放开说明**：这张卡说的是「说明」。标题、标签仍不可改——改标题会牵到卡片标题、搜索、自动化卡命名与派发提示词里的标题，属于另一件事，另开卡做，避免一张卡混两类改动。
- **上限沿用 `NOTE_MAX = 20000`**：前端 `maxLength` + Host `noteOverflow()` 双保险，超长由服务端报错而不是静默截断（背景见 [2026-11-note-length.md](2026-11-note-length.md)）。
- **执行中也允许改**：不影响正在跑的那一轮（提示词已经发出），下一轮派发用的是新说明。

## 验证

- `npm test`：31 项全过（数据层与 note 上限未改，无新增用例）。
- `node scripts/build.mjs`：`dist/client.js` 102.5 KB；`node --check dist/client.js` 通过。
- jsdom 渲染检查（一次性脚本，未入库）：详情先渲染只读说明 + 「修改说明」；点开后文本域预填原说明且 `maxLength=20000`；改成新文本保存后发出 `{ op: 'update', id, note: 'new description from ui' }`，弹「说明已更新」并收起编辑器；无说明的卡显示「还没有说明。」+「补充说明」，取消不发任何请求。
- 真实 Host 检查（一次性脚本，未入库）：`POST /task-board/op update` 改 `note` → 快照更新；20001 字被拒绝且报错带「最多 20000 字」；被拒的写入不污染原说明；可以清空；随后派发，提示词里是「说明：prompt text v2」，旧说明没有残留。

## 后续

- 标题已在 [2026-12-edit-card-title.md](2026-12-edit-card-title.md) 放开（含定时任务标题/提示词刷新）；标签仍不可改，另开卡。
- 说明按纯文本 `pre-wrap` 渲染，不解析 Markdown，与新建表单保持一致；要支持 Markdown 先定渲染器与安全边界。
