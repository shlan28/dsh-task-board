# 将 Mac 日历传输拆为独立项目

> 状态：已实施。独立目录按用户要求保留为未提交项目，未发布 npm 或推送 Git。

## 用户得到什么

`dsh-color-task-board` 继续提供看板自己的日程、周视图、跨天日程和「转为任务」。Mac 系统「日历」的授权、导入、导出和按 Mac 来源筛选从这个 npm 包移走，放到仓库外的独立目录 `../dsh-mac-calendar`，由用户日后单独提交和决定分发方式。主包安装、测试与发布不再要求 Swift、Mac 应用签名或公证。

已导入看板的日程继续作为普通日程显示和编辑；拆分时保留现有 `board.json` 中的 Mac 来源与导出映射数据，避免本地已有数据丢失。主包界面不再提供 Mac 来源筛选和传输入口。独立项目将来如何连接看板、是否单独发布为插件，作为下一阶段设计，不在这次拆分里假定已经可用。

## 当前问题与边界

当前 Mac 功能分散在 Host 操作、数据字段、客户端弹窗与筛选、Swift 助手、打包脚本和文档。仅移动 `src/mac-calendar.swift` 会留下不可用按钮和发布校验；仅从 `package.json` 排除应用包也会留下构建时依赖。仓库已有本地 `v0.4.0` 标签，指向包含 Mac 功能的旧提交；该版本尚未成功发布。拆分完成前不推送该标签，也不把它当作拆分后的发布版本。

本次“同步日历”按前述对话解释为 **Mac 系统日历导入、导出与授权**，不是看板内置日历。独立目录应是仓库的兄弟目录，不在本 npm 包的 `files` 清单或 Git 工作树内。该目录目前不在可写工作区，实施时需要单独的文件系统授权。

## 实施方案

1. 先复制 Mac 助手和传输逻辑到独立目录，补独立的构建说明与最小验证；不要在新项目尚未落盘时删除唯一源码。独立项目不自动提交、推送或发布，由用户日后单独处理。
2. 从主包移除 Mac 传输入口、独有的 UI/文案和原生应用打包发布门槛。保留内置日程及历史数据读取兼容；旧 Mac 字段不再新增，但旧文件加载后不丢失原有字段。
3. 重建客户端，验证 `npm pack --dry-run` 不含 `.app`、Swift 源码或 Mac 构建脚本；跑全部单测、四组冒烟和非 Mac 日程回归。分别核对主包与独立目录的 Git 边界。

## 逐文件待办

每项只对应一个文件；实施结果如下。

- [x] `../dsh-mac-calendar/README.md`：说明独立项目的用户用途、构建前提和当前尚未接入看板的限制。
- [x] `../dsh-mac-calendar/package.json`：提供独立的本地构建命令，不依赖主包的发布钩子。
- [x] `../dsh-mac-calendar/src/mac-calendar.swift`：迁移 EventKit 助手源码。
- [x] `../dsh-mac-calendar/src/mac-calendar.js`：迁移传输与进程桥接逻辑，并明确未来接入边界。
- [x] `../dsh-mac-calendar/native/Info.plist`：迁移应用元数据。
- [x] `../dsh-mac-calendar/native/entitlements.plist`：迁移日历权限声明。
- [x] `../dsh-mac-calendar/scripts/build.mjs`：迁移本机构建能力，路径指向独立项目。
- [x] `../dsh-mac-calendar/test/mac-calendar.test.mjs`：保留传输与桥接的可运行测试；移除依赖主包 Host 的 HTTP 路由测试。
- [x] `../dsh-mac-calendar/src/calendar.js`：保留 Mac 墙钟转换与日程输入校验。
- [x] `../dsh-mac-calendar/test/fixtures/board.js`：为独立测试保留原数据层副本。
- [x] `../dsh-mac-calendar/test/fixtures/calendar.js`：为测试数据层提供原归一逻辑。
- [x] `../dsh-mac-calendar/.gitignore`：忽略独立项目的构建产物。
- [x] `src/mac-calendar.js`：确认独立目录已保存源码后，从主包移除。
- [x] `src/mac-calendar.swift`：确认独立目录已保存源码后，从主包移除。
- [x] `native/mac-calendar/Info.plist`：确认独立目录已保存元数据后，从主包移除。
- [x] `native/mac-calendar/entitlements.plist`：确认独立目录已保存权限声明后，从主包移除。
- [x] `scripts/build-mac-calendar.mjs`：确认独立构建脚本可运行后，从主包移除。
- [x] `src/host.js`：移除 Mac 传输操作和可用性状态，保留普通日程接口。
- [x] `src/board.js`：移除新增 Mac 映射的操作，维持旧日程数据的读取兼容。
- [x] `src/calendar.js`：移除仅供 Mac 转换使用的函数，保留日程归一和跨天校验。
- [x] `client/calendar.jsx`：移除 Mac 传输弹窗和来源筛选弹窗，保留周视图与普通日程弹窗。
- [x] `client/app.jsx`：移除 Mac 按钮和筛选接线，保留周历单行布局与新建日程。
- [x] `client/store.js`：移除 Mac 请求动作和筛选偏好。
- [x] `client/i18n.js`：移除只用于 Mac 传输和来源筛选的文案。
- [x] `client/styles.css`：移除仅供上述弹窗/按钮使用的样式。
- [x] `client/icons.jsx`：核对并移除不再使用的传输图标。
- [x] `dist/client.js`：按主包客户端源码重建。
- [x] `package.json`：去掉 Mac 应用包、原生构建命令和公证发布门槛。
- [x] `package-lock.json`：核对版本和元数据；拆分未改变依赖或版本，此文件无需修改。
- [x] `.gitignore`：保留本地旧应用包的忽略规则，避免开发产物误入主仓库；npm 包清单已排除它。
- [x] `test/mac-calendar.test.mjs`：从主包测试集合移出，避免引用已迁走模块。
- [x] `test/board-calendar.test.mjs`：改为保护旧 Mac 字段的读取兼容与普通日程行为。
- [x] `test/calendar.test.mjs`：移除迁走的 Mac 转换断言，保留内置日程时间边界测试。
- [x] `README.md`：描述主包只提供内置日历，独立项目另行提供源码。
- [x] `docs/deploy.md`：移除主包安装时自动包含 Mac 助手的说明。
- [x] `docs/release.md`：移除主包发布必须签名和公证 Mac 助手的步骤。
- [x] `docs/architecture.md`：更新主包与独立项目的数据边界。
- [x] `docs/code-spec.md`：保留历史反思，调整已不适用于主包的原生发布规范。
- [x] `docs/index.md`：登记本方案并标明旧 Mac 方案为历史记录。
- [x] `docs/plans/2026-12-extract-mac-calendar.md`：回填实施、回归与剩余限制。

## 验收标准

- 主包的创建、编辑、跨天、删除及转任务仍正常；旧已导入日程可见且数据未丢。
- `npm test`、`npm run smoke`、`npm run build`、`node --check dist/client.js` 全过；`npm pack --dry-run` 不含 Mac 助手文件。
- 独立目录能本地构建并通过迁移测试；不在主包 Git 状态和 npm 包清单中。
- 不推送旧 `v0.4.0` 标签，不发布 npm；后续版本号与标签在主包拆分完成后另行确定。

## 实施与验证结果（2026-12-04）

主包 `npm test` 90 项全过，四组 `npm run smoke` 全过；客户端重建和 `node --check dist/client.js` 通过。`npm pack --dry-run --json` 的 22 个文件中不含 Mac 助手、Swift 文件或原生构建脚本。独立目录的 5 项传输/桥接测试通过，`npm run build` 构建本机开发应用包成功（160,554 字节）。旧 Mac 来源及导出映射的读取兼容已由主包回归测试覆盖。

独立目录当前是源码与构建项目，尚没有独立运行时适配或可供普通用户安装的同步入口；真实日历授权和读写仍未验收。主包本地旧 `v0.4.0` 标签仍指向拆分前提交，本次不推送标签或发布 npm。
