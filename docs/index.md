# 文档索引

dsh-task-board 是 DeepSeek Harness 的侧栏任务看板插件：任务卡可以派发到自己的会话里执行，也可以按计划自动重复执行，结果回收到「待验收」。

README 只保留项目简介、安装和使用入口；技术、产品、部署、发布与方案文档都在本目录，并由本页登记。

## 项目结构

```text
src/
  host.js       Host 半片：/task-board/* 接口、会话派发、定时任务对接、task_board 工具、提示词段落
  board.js      看板数据层：任务折叠、进度与结果、空间、自动化配置、日程关联与持久化
  calendar.js   日程校验与加载归一：墙钟日期、分钟、标题/说明上限（纯函数）
client/         浏览器半片：侧栏入口、看板面板、日历周视图、弹窗、拖拽换列与排序、已完成日期筛选、样式、i18n
dist/           构建产物 dist/client.js，安装时直接使用
locale/         插件在插件管理页里的标题与描述
scripts/        构建脚本（esbuild 打包 client/）与发布同步脚本
docs/           项目文档（本目录）
cordis.patch.yml bundle patch，插入 task-board 这一行
```

## 文档

| 文档 | 内容 |
|---|---|
| [deploy.md](deploy.md) | 部署：安装方式、安装后验证、更新、卸载、数据位置、兼容性 |
| [release.md](release.md) | 发布：版本号、npm publish、npmmirror 同步、tag、发布后校验 |
| [architecture.md](architecture.md) | 实现：host/client 分工、数据流、自动化投递链路 |
| [code-spec.md](code-spec.md) | 代码规范：分层与数据来源、UI、安全、测试约定；保留既有当日反思，新增通用规则写回对应章节 |
| [plans/2026-12-extract-mac-calendar.md](plans/2026-12-extract-mac-calendar.md) | 将 Mac 日历导入、导出与授权拆到仓库外的独立目录；旧 Mac 方案作为历史记录保留 |
| [retros/2026-12-03-development.md](retros/2026-12-03-development.md) | 2026-12-03 开发复盘、提交核对、回归结果、0.4.0 发布状态与签名阻塞 |
| [plans/](plans/) | 方案与计划文档；[2026-12-mac-calendar-import-export.md](plans/2026-12-mac-calendar-import-export.md) — Mac「日历」手动导入 / 导出、授权与周视图筛选；[2026-12-calendar-controls-style.md](plans/2026-12-calendar-controls-style.md) — 周视图日历按钮与弹窗样式；[2026-11-automation-accept-flow.md](plans/2026-11-automation-accept-flow.md) — 自动化卡的验收流程；[2026-11-task-board-workspace.md](plans/2026-11-task-board-workspace.md) — 任务卡绑定工作区；[2026-11-task-board-spaces.md](plans/2026-11-task-board-spaces.md) — 空间隔离与空间下拉；[2026-11-space-queue-done-view.md](plans/2026-11-space-queue-done-view.md) — 空间一键排队与已完成精简视图；[2026-11-card-reorder.md](plans/2026-11-card-reorder.md) — 同列卡片上下拖动排序；[2026-11-codex-acp-executor.md](plans/2026-11-codex-acp-executor.md) — Codex（ACP）执行者与 Codex 自动化；[2026-11-marketing-source-coverage.md](plans/2026-11-marketing-source-coverage.md) — 营销卡源覆盖指标与轮换、映维网地址修正、X 只当线索；[2026-11-note-length.md](plans/2026-11-note-length.md) — 卡片备注上限 4000 → 20000、超长报错、详情限高滚动；[2026-12-edit-card-description.md](plans/2026-12-edit-card-description.md) — 建卡后可在详情里改说明（此前只读）、空说明也能补；[2026-12-edit-card-title.md](plans/2026-12-edit-card-title.md) — 详情头区原位改标题、Esc 先取消编辑、定时任务标题与提示词同步刷新；[2026-12-manual-card-status.md](plans/2026-12-manual-card-status.md) — 详情里用「状态」分段按钮手动改列、自动化卡提示已完成会暂停；[2026-12-edit-title-note-tests.md](plans/2026-12-edit-title-note-tests.md) — 改标题/改说明依赖的 Host 侧 update 语义补回归测试；[2026-12-card-title-wrap.md](plans/2026-12-card-title-wrap.md) — 卡片与详情的标题按宽度换行、不再单行/两行折叠；[2026-12-card-workspace-chip.md](plans/2026-12-card-workspace-chip.md) — 卡片工作区 chip 显示工作区名、不再重复卡片标题；[2026-12-header-layout.md](plans/2026-12-header-layout.md) — 页头三段式布局（标题+月份/日期/筛选+搜索/新建+机器人）与一键执行二次确认；[2026-12-note-images.md](plans/2026-12-note-images.md) — 说明支持插入图片（上传接口、图片落盘、粘贴/拖放、图文渲染与孤儿清理）；[2026-12-media-route-tests.md](plans/2026-12-media-route-tests.md) — 图片路由 HEAD/404/缓存头补回归测试；[2026-12-calendar-view.md](plans/2026-12-calendar-view.md) — 日历模式与周视图（页头切换、0–24 点半小时线、日程独立创建/转为任务、跨天日程） |

## 维护约定

- 技术、产品、bug 文档统一放本目录，并在上面的表格里登记。
- 新的方案/计划写进 `plans/`，命名 `YYYY-MM-<主题>.md`，完成后补上验证结果。
- 部署方式、依赖版本或数据位置变化时，同步更新 [deploy.md](deploy.md)。
- README 不写发布/部署细则，只放简介、功能、安装入口和使用说明，细则链接到本目录。
