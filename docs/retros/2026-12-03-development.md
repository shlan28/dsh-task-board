# 2026-12-03 当日开发复盘

## 用户看到的变化

今天的六个提交让看板可以手动从 Mac「日历」导入日程、向选定日历导出日程，并按来源筛选周视图。导入和导出会先预览再确认，重复项与部分失败有可见结果。独立的无窗口日历助手承接系统授权；周历页头的日期和三个动作合成一行，深色模式的半小时分隔线也更轻。

当前版本仍为 `0.3.2`。这些改动已在本地 `main` 提交，尚未作为新版本发布。真实 Mac 日历的首次授权、读取与写入仍待在专用测试日历上验收；不能把模拟测试通过等同于真实用户流程通过。

## 提交与工作区

按本地时间 2026-12-03 00:00 至 12-04 00:00 检查，今天有六个提交：

| 提交 | 内容 |
| --- | --- |
| `468da84` | Mac 日历传输与周视图来源筛选 |
| `4f9b18e` | 传输、墙钟时间和持久化测试 |
| `f7742eb` | 独立日历助手与弹窗优化 |
| `bbdf1c8` | 助手授权和通信测试 |
| `80238de` | 周历日期与动作单行布局 |
| `5a01e9c` | 深色半点线对比度修正 |

检查前工作区无未提交文件；客户端重建后 `dist/client.js` 与提交版本一致。检查时本地 `main` 比 `origin/main` 超前 25 个提交，因此“已提交”仅指本地 Git，不代表已经推送或发布。

## 回归与测试缺口

- `npm test`：98 项通过，0 失败；已覆盖日历来源持久化、重复导入导出、预览令牌、部分成功、权限状态、跨站请求和夏令时边界。对照本日改动与现有用例，未发现需要补写的确定性单元测试缺口。
- `npm run smoke`：Codex、自动化、队列和日历四组均通过。
- `npm run build`、`node --check dist/client.js`、重建产物差异检查均通过。
- `npm run build:mac-calendar -- --dev`：本地应用包构建成功，大小 160,554 字节。`npm --cache .npm-cache pack --dry-run --json`：包清单包含助手、签名文件及可执行文件，执行位保留。首次直接运行 `npm pack --dry-run --json` 因全局 npm 缓存目录权限不足失败，改用项目缓存后通过。

本轮未触碰真实个人日历。正式发布仍缺 Developer ID 签名、公证验证，以及在未授权 Mac 上完成首次弹窗、允许/拒绝/撤销和专用测试日历的导入导出。周历布局与颜色已有本日提交中的模拟浏览器截图验收记录，本轮未重新做视觉截图。

## 反思与后续

1. 原生权限归属取决于真实启动链。先前 CLI 助手虽然发起授权请求，系统却将其归到 Host；独立应用包通过 Launch Services 健康检查后才能证明应用标识归属，真实授权仍需发布签名环境验证。通用规则已写入 [code-spec.md](../code-spec.md)。
2. 跨进程批量导出可能在写入成功与回传之间中断。逐条记录完整返回的外部标识，并在下次预览中提示潜在重复，比只返回批次总数更容易恢复。通用规则已写入 [code-spec.md](../code-spec.md)。
3. UI 密度修改需要同时检查窄面板、深色底色和可访问名称。单行工具栏及半点线已有模拟浏览器验收，但真实设备上的对比度仍有观察空间；本轮不据此改写已有样式。

## 复核与发布（19:10 定时卡）

- 复核：工作区仍无未提交文件；`npm run build` 重建后 `dist/client.js` 与提交版本一致（169.5 KB）；`npm test` 98 项全过；`npm run smoke` 的 Codex、自动化、队列、日历四组全过；`npm run build:mac-calendar -- --dev` 重新构建成功（160,554 字节）。
- 其他项目：`default-workspace/` 下的 `codex-bridge`、`dsh-media-desk` 不是 git 仓库；`Documents/New project` 分支还没有提交；`Documents/GitHub/amagent_website` 今日无改动。因此今天没有别的项目在等提交。
- 发布：按用户确认把版本从 `0.3.2` 提到 `0.4.0`（提交 `9cf0991`，tag `v0.4.0`）。`npm publish` 在 `prepublishOnly` 的 `build:mac-calendar --verify-release` 失败：`stapler validate` 报应用包没有公证票据。本机 `security find-identity -v -p codesigning` 只有 `Apple Development` 身份，缺 `Developer ID Application` 证书和 notary keychain profile，环境变量 `TASK_BOARD_MAC_SIGN_IDENTITY` / `TASK_BOARD_MAC_NOTARY_PROFILE` 也未配置。npm 上最新仍是 `0.3.2`，没有发布出去。
- 结论：发布卡在签名与公证环境，不是代码问题。你决定先停在本地：`0.4.0` 的版本提交与 `v0.4.0` tag 保留在本地，等 Developer ID 与 notary 凭据就绪后再发布；npm 上最新仍是 `0.3.2`。补齐后重跑 `npm publish`、`npm run sync-mirror`、代理推送 `main --follow-tags` 即可完成。

## 待办

每项待办只对应一个文件。

- [x] `docs/retros/2026-12-03-development.md`：记录当日提交、回归结果、反思与发布限制。
- [x] `docs/code-spec.md`：将授权归属、批量结果恢复和原生发布验收写成通用规则。
- [x] `docs/index.md`：登记独立复盘文档。
- [ ] Developer ID 身份与 notary profile 就绪后：`npm publish` → `npm run sync-mirror` → 带代理推送 `main --follow-tags`，完成 `0.4.0` 发布。
