# 图片路由：HEAD / 404 / 缓存头补回归测试

> 状态：已实施（2026-12-02）。背景：[2026-12-note-images.md](2026-12-note-images.md) 实现了 `/task-board/image` 上传与读回，`test/media.test.mjs` 已覆盖嗅探、落盘、清理、GET 与错误分支；但 `handleImage` 的 `HEAD` 分支、404 响应体、以及 `cache-control` 只在一次性脚本里核过，没有入库。

## 缺口

| 行为 | 依赖方 | 当时验证方式 |
|---|---|---|
| `HEAD /task-board/image/<name>` 只回头和头，不流正文 | 浏览器预检、`<img>` 重试 | 一次性脚本 |
| 读取不存在图片返回 404 + `{ error: '图片不存在' }` | 说明里引用了已清理的图片 | 一次性脚本 |
| `GET`/`HEAD` 带 `cache-control: private, max-age=31536000, immutable` | 文件名随机段、内容不变，可长缓存 | 一次性脚本 |

## 改法

- `test/media.test.mjs`：GET 用例补 `cache-control` 断言；新增 1 项 HEAD 用例（状态码、`content-length`、缓存头、响应体为空）；「不认识的路径」用例补 404 状态码与响应体断言。
- 测试只依赖既有 mock `req`/`res` 与临时目录夹具，不新增依赖，不碰 `src/`、`client/`、`dist/`。

## 验证

- `npm test`：57 项全过（原 56 + 新增 HEAD 用例 1 项，另两处为既有用例内的断言加强）。
- `node scripts/build.mjs`：构建产物无变化（本轮未动客户端源码）。
