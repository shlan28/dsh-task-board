# 部署

插件是一个 DSH bundle 包：同一个包提供 Host 半片和浏览器半片。装进某个 profile 后，对该 profile 下的**所有会话**生效，不需要重启 Harness（Host 模块在装载时读取，换代码要重装一次，见「更新」）。

## 兼容性

- DSH `>=0.2.1-rc.5 <0.3.0`
- Node `>=20`
- 仓库自带 `dist/client.js`，安装时不需要构建
- Codex 执行者（可选）：本机 Codex CLI 已安装并登录；首次运行通过 `npx -y @agentclientprotocol/codex-acp` 拉取 ACP 适配器，或预装 `codex-acp` 后在弹窗「高级」里填路径

## 安装方式

### 1. 从 npm 安装（推荐给使用者）

在 DSH 的「插件」页安装外部 bundle，填入包名：

```
dsh-color-task-board
```

指定版本：`dsh-color-task-board@0.3.0`。

用 `dsh` CLI 安装到某个 profile：

```bash
dsh plugin --profile desktop add dsh-color-task-board
```

### 2. 从 GitHub 安装

填入 pnpm spec，二选一：

```
github:shlan28/dsh-task-board
https://github.com/shlan28/dsh-task-board
```

### 3. 本地开发安装（link）

```bash
git clone https://github.com/shlan28/dsh-task-board.git
cd dsh-task-board
npm install
node scripts/build.mjs
```

然后在「插件」页安装这个目录的**绝对路径**，profile 里会以 `link:` 依赖指向它，改代码不用重新发布。

以上方式也可以让 agent 直接调用 `plugin_manager`：

- 安装：`install_bundle`，`target` 填上面的包名 / spec / 目录
- 已安装时先 `remove_bundle`（`target` 填包名）再 `install_bundle`

## 安装后验证

- 侧栏出现「任务看板」入口，点开显示四列看板
- 页头右上角的空间下拉显示「默认空间」，可以新建空间并在空间之间切换
- 任意会话里 `task_board` 工具可调用（`list` 返回 `ok: true`）
- 宿主侧数据接口可用：`GET /task-board/state`（未带鉴权头会返回 401，属正常）
- 自动化卡片会在 Harness 的「自动化任务」页面出现同名任务（标题形如 `任务看板 · <卡片标题>`）；Codex 卡的自动化由插件自己调度，**不会**出现在这个页面
- 页头「新建任务」右侧出现 agent 图标：点开后能显示本机 Codex 路径/版本/登录状态；「测试连接」成功说明 ACP 适配器可用
- 新建/详情里「执行者」可以切到 Codex (ACP)；Codex 卡的自动化在卡片详情里能看到「下次执行」

## 更新

- **开发模式（link 到本地目录）**：改 `client/` → `node scripts/build.mjs` → 刷新页面；改 `src/`（Host 半片）→ 卸载再安装一次，Host 才会加载新代码。
- **npm 安装**：插件页卸载 `dsh-color-task-board`，再安装新版本（`dsh-color-task-board@x.y.z`）。没有一键升级按钮，因为包和 bundle 行是绑定的。

## 卸载

插件页卸载 `dsh-color-task-board`。卸载会停掉正在运行的 Codex 子进程（卡片重启后会标成「运行中断」），但不会删除看板数据，也不会删除已经创建在 DSH 定时任务服务里的自动化任务；需要的话在「自动化任务」页面单独删。

## 数据位置

| 数据 | 位置 | 说明 |
|---|---|---|
| 看板卡片、空间与日程 | `$DSH_HOME/task-board/board.json` | 普通 JSON（`version: 6`，含 `spaces` / `activeSpaceId` / 空间 `queue` / 卡片 `spaceId` / `executor` / Codex 运行信息 / `events` 日程与跨天 `endDate`），插件自己读写；原子写入（临时文件 + rename）；旧格式会自动迁移 |
| 说明里的图片 | `$DSH_HOME/task-board/images/` | 上传的 PNG / JPEG / GIF / WebP，权限 `600`；说明文本只记 `/task-board/image/...` 地址，删卡与清空已完成时清理不再被引用的文件 |
| Codex 运行配置 | `$DSH_HOME/task-board/agent.json` | 代码路径、适配器命令、默认模型、运行权限、自动确认；不存密钥，权限 `600` |
| DSH 卡自动化规则 | `$DSH_HOME/storages/schedule.json` | 由 DSH 内置定时任务服务持有，卡片里只存任务 id、规则和预留会话 |
| Codex 卡自动化规则 | `$DSH_HOME/task-board/board.json` | 存在卡片的 `automation` 里（`engine: board`），由插件按 `nextAt` 触发 |

> 升级说明：v4/v5 的 `board.json` 会自动迁移到 v6（补 `events: []` 与 `endDate`）。迁移后不要降级到读旧结构的版本——旧版会按旧结构重写并丢掉日程；确实要降级时先备份 `board.json`。

插件不写会话日志、不改 profile 配置。


## Mac 日历助手

带有 Mac 日历功能的发布包包含 `dist/Task Board Calendar.app`。在日历周视图打开「导入/导出」，点击「连接 Mac 日历」，按系统提示授予 Task Board Calendar 完全访问。可从「系统设置 → 隐私与安全性 → 日历」调整权限，回到看板后点击「重新检查」。助手按需启动，用户侧无需安装 Xcode Command Line Tools。

从源码开发时，在仓库根目录运行 `npm run build:mac-calendar -- --dev`，生成本机架构的临时签名包，用于验证启动和进程通信。正式签名与公证见 [发布流程](release.md)。
