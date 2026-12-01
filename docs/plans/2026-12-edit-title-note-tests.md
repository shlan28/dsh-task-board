# 改标题 / 改说明：补上 Host 侧 update 语义的回归测试

> 状态：已实施（2026-12-01）。背景：当天前两个提交 [2026-12-edit-card-description.md](2026-12-edit-card-description.md)、[2026-12-edit-card-title.md](2026-12-edit-card-title.md) 只改浏览器半片，数据层没动，所以当时没加用例；但 UI 依赖的 `board.update` 语义（标题空白保留旧值、超长截断、说明可清空、局部 patch 不串字段）只在一次性脚本里验证过，没有入库。第三个提交 [2026-12-manual-card-status.md](2026-12-manual-card-status.md) 已补了 `test/board-move.test.mjs`，这里补齐 update 这一半。

## 缺口

| 行为 | 谁依赖它 | 当时验证方式 |
|---|---|---|
| `update({ title })` 改标题、空白保留旧值、>200 截断 | 详情头区铅笔改名 | 一次性 jsdom / 真实 Host 脚本，未入库 |
| `update({ note })` 补写与清空（空字符串） | 详情「说明」区块保存 | 同上 |
| 局部 patch 不串字段 | 改标题只发 `{ title }`、改说明只发 `{ note }` | 未单独验证 |
| 未知卡片 `update` 返回 `null` | 抽屉里卡片被别处删掉后的兜底 | 未单独验证 |

## 改法

- 新增 `test/board-update.test.mjs`，沿用其他测试的 `mkdtemp` + `Board` 临时目录夹具，共 6 项：
  1. 改名生效、首尾空白裁掉；
  2. 空白标题保留旧值；
  3. 超过 200 字截到 200；
  4. 说明可清空、可补写；
  5. 改标题不影响说明、改说明不影响标题；
  6. 未知卡片返回 `null` 且不改数据。
- 不新增测试依赖，不碰 `src/`、`client/`、`dist/`。

## 验证

- `npm test`：40 项全过（原 34 + 新增 6）。
- `npm run smoke`：三个冒烟脚本全过（改标题/改说明不涉及派发链路，属回归确认）。
- `node scripts/build.mjs`：构建产物无变化（本轮未动客户端源码）。
