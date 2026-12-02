# 卡片工作区 chip：不再把卡片标题当工作区名

> 状态：已实施（2026-12-02）。用户反馈「卡片上写了2个标题，去掉tag样式的标题」。

## 现象

看板卡片上出现两个「标题」：卡片正面顶部有一枚带文件夹图标的 chip，显示的内容和卡片标题一模一样；chip 下面才是真正的卡片标题（h3）。用户说的「tag 样式的标题」就是这枚 chip。

## 根因

`client/app.jsx` 的 `Card` 把整张卡片传给了只接受工作区对象的 `workspaceLabel`：

- `workspaceLabel(workspace)` 读的是工作区对象的 `title` / `path`；
- 卡片 chip 的调用点传的是 `task`（卡片对象），卡片恰好也有 `title` 字段，于是 `workspaceLabel(task)` 返回了卡片标题，而不是工作区名。

从工作区绑定功能（`f82e030`）起就有这个问题：只要卡片设了 `workspacePath`，chip 就显示卡片标题，卡片看起来有两个标题。

## 改法

| 位置 | 改动 |
|---|---|
| `client/app.jsx` | 新增 `taskWorkspaceLabel(task)`：返回 `task.workspaceTitle \|\| baseName(task.workspacePath)` |
| `client/app.jsx` | 卡片 chip 从 `workspaceLabel(task)` 改为 `taskWorkspaceLabel(task)`；`workspaceLabel` 继续只给工作区对象（新建/详情里的工作区下拉）用 |
| `dist/client.js` | 重新打包（106.2 KB） |

不改 `workspaceLabel` 本身，避免影响新建弹窗和详情里两处工作区下拉；只修卡片的调用点。

## 验证

- jsdom 实渲染（一次性脚本，未入库）：加载真实 `dist/client.js` + 真实 `~/.dsh/task-board/board.json`。修复前 chip 文本是「切换空间和按顺序执行，这2个区域到顶部。 新建任务这个…」（卡片标题），卡片 `textContent` 里标题出现两次；修复后 chip 文本是 `dsh-task-board`，标题只出现一次（h3），chip 的 `title` 属性仍是完整路径。
- 数据核对：当前所有带 `workspacePath` 的卡片都有 `workspaceTitle`；工作区被移除时退回 `basename(path)`。
- `npm test`：40 项全过（本轮只改浏览器半片，用例不受影响）；`node scripts/build.mjs` + `node --check` 通过。
- 未在真实 GUI 复验：本地 profile 是这个目录的 `link:` 安装，刷新页面即加载新 `dist/client.js`，需要人眼确认一次。

## 后续

- 如果希望工作区 chip 更安静，可以只在多工作区混排时显示；不在本轮。
- 卡片说明仍是两行折叠，另行处理。
