# 页头三段式布局与「执行全部待办」二次确认

> 状态：已实施（2026-12-02）。用户要求看板顶部按三段归位，并给一键执行加确认弹窗，避免误点。

## 需求

用户给出的目标布局：

```text
任务看板   月份                      靠右：切换空间  按顺序执行全部任务btn
                  日期 xxx
3个状态栏  搜索框        靠右：新建任务 机器人icon
```

- 第一行：标题「任务看板」+ 月份；右侧是空间切换和「按顺序执行待办」。
- 第二行：日期。
- 第三行：三个状态筛选 + 搜索框；右侧是「新建任务」和 Codex 机器人图标。
- 点「按顺序执行待办」先弹二次确认，确认后才开始排队（很容易误点）。

## 改法

| 位置 | 改动 |
|---|---|
| `client/app.jsx` | `Header` 重排为 `tb-head-main`（`tb-head-id`：标题+月份、日期；`tb-head-top-actions`：空间、排队）和 `tb-head-bottom`（`tb-head-overview`：筛选、搜索；`tb-head-bottom-actions`：新建任务、Codex 图标） |
| `client/app.jsx` | `QueueButton` 增加 `confirming` 本地状态：空闲时点击只打开 `Modal` 确认，点「开始」才调 `startQueue`；队列运行中仍是停止按钮，不再确认 |
| `client/i18n.js` | 新增 4 个中英文案：确认标题、待办张数说明、完成/失败去向说明、「开始」 |
| `client/styles.css` | 新增页头两行布局类；月份改为标题右侧基线对齐；搜索框在筛选后自适应（宽屏上限 400px）；`is-narrow` 时逐行堆叠 |
| `dist/client.js` | 重新打包（109.1 KB） |
| `README.md` | 一键排队说明补「点击后先弹二次确认」 |
| `docs/index.md` | 登记本方案 |

设计取舍：

- **日期行保留计数**：需求只写了「日期」，但原有的「N 个进行中 / N 个待验收」是有用的概览信息，继续跟在日期后面，不随重排丢掉。
- **月份跟标题走**：月份从标题左上方挪到标题右侧，随标题基线对齐；窄屏换行时月份仍跟标题在一起。
- **搜索框放在筛选后面**：按用户给的顺序（3 个状态栏、搜索框）排；宽屏最多 400px，避免把右侧按钮推得太散，窄屏下铺满可用宽度。
- **确认只拦启动**：队列运行中的按钮语义是「停止后续派发」，误点后果可控，不再二次确认；确认弹窗打开期间如果队列从别处启动，弹窗会自动收起。
- **确认弹窗留在按钮本地**：不新增 store 的 dialog 类型，避免把一次确认扩散到全局弹窗状态；现有 `Modal`、`.tb-confirm`、`.tb-btn` 直接复用。

## 验证

- `node scripts/build.mjs`：`dist/client.js` 109.1 KB；`node --check dist/client.js` 通过。
- `npm test`：40 项全过（本轮只改浏览器半片，Host 用例不受影响）。
- headless Chrome 1440×900 实渲染（一次性预览脚本与截图在临时目录，未入库），DOM 顺序符合预期：
  - `.tb-head-main` → left `.tb-head-id`（`h1` 任务看板 + `.tb-kicker` 十二月 + `.tb-head-date`），right `.tb-head-top-actions`（`.tb-space`、`.tb-queue`）；
  - `.tb-head-bottom` → left `.tb-head-overview`（`.tb-filters` 三个按钮、`.tb-search`），right `.tb-head-bottom-actions`（`.tb-primary`、`.tb-agentbtn`）。
- 交互验证：点 `.tb-queue` 弹出「按顺序执行待办？」和 2 张待办说明，点「取消」关闭；再点一次后点「开始」，弹窗关闭并触发 `startQueue`（成功的提示走 `Queue started: {n} cards`）。把空间队列置为运行中后，按钮显示「Queue 1/2」，点击只停止派发，不出现确认弹窗。
- 860px 窄屏截图：标题+月份 → 日期 → 空间/排队 → 筛选/搜索 → 新建任务/机器人，逐行堆叠，无溢出。
- 未在真实 GUI 复验：本地 profile 是这个目录的 `link:` 安装，刷新页面即加载新的 `dist/client.js`，需要人眼确认一次主题色与动效。

## 后续

- 搜索框上限 400px 是经验值；若真实面板更宽且希望搜索更长，可调 `.tb-search` 的 `max-width`。
- 确认弹窗没有自动聚焦按钮（与现有删除空间弹窗一致）；如果误按回车启动成为问题，再补默认聚焦「取消」。
