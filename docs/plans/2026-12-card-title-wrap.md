# 标题换行：卡片与详情不再折叠标题

> 状态：已实施（2026-12-02）。用户反馈「标题要换行，否则都被折叠了」。

## 折叠在哪

标题在浏览器半片里出现三处，之前各自用不同方式截断，长标题一律看不到全貌：

| 位置 | 选择器 | 原行为 |
|---|---|---|
| 看板卡片标题 | `.tb-card-title` | `display: -webkit-box` + `-webkit-line-clamp: 2`，超过两行用省略号截掉 |
| 已完成小卡标题 | `.tb-card.is-compact .tb-card-title` | 在上面基础上再压成 `-webkit-line-clamp: 1`，只留一行 |
| 详情抽屉头区标题 | `.tb-dialog-head h2` | `white-space: nowrap` + `text-overflow: ellipsis`，完全不换行 |

卡片的说明（`.tb-card-note`）也 clamp 两行，但那不是标题，本轮不动。

## 改法

| 位置 | 改动 |
|---|---|
| `client/styles.css` | `.tb-card-title` 去掉 `-webkit-box` / `line-clamp` / `overflow: hidden`，改 `overflow-wrap: anywhere` 兜住超长无空格串 |
| `client/styles.css` | `.tb-card.is-compact .tb-card-title` 去掉 `-webkit-line-clamp: 1`，继承标题的换行规则 |
| `client/styles.css` | `.tb-done-line` 由 `align-items: center` 改 `flex-start`，`.tb-done-dot` 加 `margin-top: 6px`，标题换行后圆点跟第一行文字对齐 |
| `client/styles.css` | `.tb-dialog-head` 由 `align-items: center` 改 `flex-start`（标题多行时编辑/关闭按钮不再垂直居中），`.tb-dialog-head h2` 去掉 `nowrap` / `ellipsis`，改换行 + `overflow-wrap: anywhere`，补 `padding-top: 2px` 与按钮顶线对齐 |
| `dist/client.js` | 重新打包（106.1 KB） |
| `README.md` | 功能清单加「标题不折叠」一条；已完成精简视图的「两行小卡」说明改成标题可换行 |

设计取舍：

- **不设行数上限**：三处标题都不再 clamp。标题上限本身是 200 字（Host 侧 `text(title, 200)`），实际标题多在 40 字内；写死两行仍然会在第 3 行截断，等于把问题挪个地方。
- **已完成小卡也是一条规则**：「已完成」列原本靠一行标题保持紧凑，但一行连常用标题都放不下，长标题全变成同一截前缀，反而分不清卡片；换行后靠日期筛选控制列表长度，不再靠砍标题。
- **圆点跟首行对齐**：标题改成可换行后，`align-items: center` 会把圆点放到多行文字的正中间，看起来像挂在段落中间，所以改成顶对齐 + 6px 偏移（6px 圆点对 17px 行高）。
- **抽屉头区只调对齐，不改结构**：`h2` 仍在 `Modal` 头区原位，编辑态还是由 `.tb-title-edit` 输入框顶掉它，换行不影响改标题的交互。
- **说明仍是两行**：卡片上的说明是辅助信息，长说明留给详情；只放开标题符合本次范围。

## 验证

- `node scripts/build.mjs`：`dist/client.js` 106.1 KB；`node --check dist/client.js` 通过；`grep line-clamp` 只剩说明那一处。
- `npm test`：40 项全过（本轮只动 CSS，用例不受影响）。
- 静态预览实渲染（headless Chrome + 真实 `client/styles.css`，脚本与截图放在临时目录未入库）：改前 280px 列宽下卡片标题两行后带省略号、已完成小卡一行省略号、468px 抽屉头区一行省略号；改后三处都完整换行（卡片标题 3 行、小卡标题 2 行且圆点贴首行、抽屉头区 2 行且按钮贴顶）。
- 未在真实 GUI 里复验：本地 profile 是这个目录的 `link:` 安装，刷新页面即加载新的 `dist/client.js`，需要人眼确认一次。

## 后续

- 极长标题（接近 200 字）现在会把卡片撑得很高；真遇到再考虑「两行 + 悬浮查看全文」，不在本轮。
- 卡片说明仍折叠两行，若也要求展开再单开卡。
