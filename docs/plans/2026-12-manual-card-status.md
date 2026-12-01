# 卡片状态：详情里可以手动改

> 状态：已实施（2026-12-01）。看板上的卡片以前只能拖到别的列换状态，详情抽屉里除了「退回待办」没有别的入口；用户反馈「卡片不能手动修改状态」。

## 原来改不了在哪

数据层和接口早就支持，缺口在浏览器半片：

| 层 | 现状 |
|---|---|
| `src/board.js` | `move(id, column)` 校验列名后 `applyColumn()`：进「已完成」补 `progress = 100` 与 `finishedAt`，回「待办」清进度和完成时间 |
| `src/host.js` | HTTP 与 `task_board` 工具的 `move` 都透传；自动化卡换列后由 `syncAutomationByColumn` 同步定时任务的暂停/恢复 |
| `client/app.jsx` | 面板上靠 HTML5 拖拽换列；详情抽屉的 `StatusPill` 只读，页脚只有「退回待办」一个方向 |

也就是说：拖拽能用，但「我在这张卡的详情里，想把它从待验收改成进行中」没有入口；自动化卡进「已完成」会暂停定时任务这件事，界面上也看不到。

## 改法

| 位置 | 改动 |
|---|---|
| `client/app.jsx` | `DetailSheet` 增加 `columnSaving` 状态与 `changeColumn(next)`：走 `actions.move(task.id, next)`（与拖拽同一个 `move` 接口），成功后弹「状态已更新」；Host 返回 `warning` 时按错误 Toast 提示 |
| `client/app.jsx` | 「进度」区块后新增「状态」区块：复用新建面板的 `.tb-seg` 分段按钮，四个列各一颗，当前列 `is-on`、`aria-pressed`；保存中禁用全部按钮。自动化卡在按钮下方多一行提示「已完成会暂停定时任务」 |
| `client/i18n.js` | 新增 `Status` / `Status updated` / 自动化提示三组中英文案 |
| `client/styles.css` | `.tb-status-seg { margin-top: 2px; }`，与执行者分段按钮对齐 |
| `test/board-move.test.mjs` | 锁住详情按钮依赖的列语义：任意列可切、进/出「已完成」的进度与完成时间、未知列与未知卡不改数据 |
| `dist/client.js` | 重新打包（105.8 KB） |

设计取舍：

- **复用分段按钮，不另开弹窗**：新建任务时选「所在列」就是这套 `.tb-seg`，详情里再出现同样的四颗按钮，用户不用学第二套交互；一次点击就能到任意列，比下拉少一步。
- **与拖拽同一条链路**：客户端只发 `POST /task-board/op move`，不新增接口；自动化卡的暂停/恢复、队列跳卡、`revision` 推进都还是 Host 既有逻辑，不担心两套状态机打架。
- **运行中的卡也能改**：`turn/end` 折叠时如果卡片已经在「已完成」就保持完成（`fold` 里 `column === 'done'` 的分支），所以执行到一半手动收进「已完成」不会被跑完的结果拽回「待验收」。这也是拖拽原本就有的语义，没有收紧。
- **保留页脚「退回待办」**：它是最常用的单向动作，和状态按钮并存不算重复；真要省一次点击，页脚那颗更顺手。
- **没动 `StatusPill`**：详情头部的状态胶囊继续只读，避免「看起来能点」的歧义；状态控制放在有标题的区块里，位置和「工作区 / 执行者 / 自动化」一致。

## 验证

- `npm test`：34 项全过（新增 3 项 `board-move` 用例）。
- `node scripts/build.mjs`：`dist/client.js` 105.8 KB；`node --check dist/client.js` 与 `client/i18n.js` 通过。
- jsdom 实渲染检查（一次性脚本，未入库）：详情抽屉渲染出「Status」区块与 4 颗按钮，当前列 `Todo` 为 `is-on`；点「In progress」发出 `{ op: 'move', id, column: 'doing' }`，随后当前列变为 `In progress`、弹出「Status updated」；自动化卡额外渲染「Done pauses the automation; moving the card out resumes it.」提示；Host 返回 `warning` 时 Toast 带 `is-error` 且显示 warning 文本。
- 真实 Host 未跑：`move` 接口本轮没有改动，拖拽路径已在既有版本里验证过；自动化暂停/恢复依赖宿主 `schedule`，与之前一致。

## 后续

- 标签仍不可改（改标签会牵到搜索、标签快捷条和筛选展示），仍单开卡。
- 没有做键盘快捷键或卡片右键菜单；触屏设备上拖拽不可用时，详情里的状态按钮就是替代入口，但没有专门做移动端适配。
