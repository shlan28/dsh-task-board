# 卡片说明支持插入图片

> 状态：已实施（2026-12-02）。起因：卡片「说明」一直是纯文本，截图或多图示例只能放到别的图床再贴链接，看板里看不到图。

## 原来为什么插不了图

| 层 | 现状 |
|---|---|
| `src/board.js` | `note` 是普通字符串（上限 20000 字），不解析内容 |
| `src/host.js` | 只有 `/task-board/state` 与 `/task-board/op`，没有任何上传或静态图片接口 |
| `client/app.jsx` | 新建/详情都用 `<textarea>` 收说明，只读态用 `tb-prose` 按纯文本 `pre-wrap` 渲染 |
| 数据 | 看板数据全在 `board.json`，没有放二进制文件的地方 |

## 改法

| 位置 | 改动 |
|---|---|
| `src/media.js`（新增） | 图片字节嗅探（PNG / JPEG / GIF / WebP）、保存到 `$DSH_HOME/task-board/images/`、按文件名读回、引用提取与孤儿清理 |
| `src/host.js` | 新增 `POST /task-board/image`（原始字节上传，单张 ≤ 8 MB）与 `GET/HEAD /task-board/image/<name>`（流式返回，MIME 由字节嗅探决定）；删卡/清空完成时清理不再被任何说明引用的图片 |
| `client/note.js`（新增） | 说明的图片语法解析：`splitNote` / `noteImages` / `notePreview` / `insertNoteImage`，纯函数可单测 |
| `client/note.jsx`（新增） | `NoteField`（插入图片按钮 + 粘贴 + 拖放 + 缩略图预览）与 `NoteBody`（只读渲染图文） |
| `client/store.js` | `uploadImage(file)`：把文件按原始字节 POST 到 `/task-board/image` |
| `client/app.jsx` | 新建表单与详情说明改用 `NoteField`；只读说明用 `NoteBody`；卡片列表预览用 `notePreview` 去掉 Markdown 图片标记；搜索也按预览文本匹配 |
| `client/styles.css` | 图片限宽、圆角，编辑区工具条、拖放高亮、缩略图 |
| `client/i18n.js` | 新增图片相关中英文案 |
| `dist/client.js` | `node scripts/build.mjs` 重新打包 |

### 存储与语法

- 图片文件：`$DSH_HOME/task-board/images/img_<base36 时间><随机>.png|jpg|gif|webp`，权限 `600`；不写进 `board.json`，避免 JSON 被 base64 撑大。
- 说明里存 Markdown 图片语法：`![截图](/task-board/image/img_xxx.png)`。地址是绝对路径，与面板现有的 `/task-board/state` 请求同源，`<img>` 直接带浏览器会话鉴权。
- 只认插件自己上传的图片：渲染时只接受 `^/task-board/image/img_[A-Za-z0-9]+\.(png|jpe?g|gif|webp)$`，其他 URL（含 `https://`）保持纯文本显示，避免说明里的外链变成跟踪像素，也避免 `javascript:` 之类注入。
- 大小上限 8 MB，字节嗅探决定 MIME（不信任请求头），只放行四种浏览器可直接渲染的位图格式；**不接受 SVG**（可带脚本）。
- 引用清理：删卡或「清空已完成」后，扫描剩余卡片的说明，删除超过 10 分钟仍没人引用的图片文件；10 分钟窗口用来避开「刚上传、还没保存说明」的竞态。新建表单里上传后放弃建卡仍会留下孤儿文件，属于已知取舍。

### UI

- 编辑态：说明文本域上方一行工具条——「插入图片」按钮（文件选择）+ 提示「可以粘贴截图，或把图片拖进来」；支持剪贴板粘贴与拖放；上传中按钮禁用，成功后把 Markdown 插到光标处，光标落到标记之后。
- 编辑态下方按草稿里的图片生成缩略图，插入后立刻能看到。
- 只读态：`NoteBody` 按图片标记切段，文本段保留 `pre-wrap`，图片段 `max-width:100%` 块级显示；详情区块仍限高滚动。
- 卡片列表：说明预览把图片标记替换成 alt 文字（没有 alt 用「图片」），不再把 `![](...)` 原文露出来；已完成卡的工具提示同理。
- 新建表单与详情共用 `NoteField`，两条入口行为一致。

## 验证

- `npm test`：56 项全过（新增 `test/media.test.mjs` 10 项、`test/note-parse.test.mjs` 7 项，其中含上传/读取路由的 mock 检查；原有数据层与 note 上限用例未受影响）。
- `node scripts/build.mjs`：`dist/client.js` 116.2 KB；`node --check dist/client.js` 通过。
- jsdom 渲染检查（一次性脚本，未入库）：详情只读态把 `![截图](/task-board/image/img_abc123.png)` 渲染成 `<img src>`，外链图片保持纯文本；编辑态有「插入图片」按钮，粘贴 PNG 后发一次 `POST /task-board/image`，标记插到光标处、缩略图出现、光标落在标记之后；9 MB 文件不发起上传。
- 真实 Host 检查（一次性脚本，未入库，临时 `DSH_HOME` + fake `ctx` 调 `apply`）：`POST /task-board/image`（PNG 字节）返回 `url`；建卡写带图说明后 `/state` 里说明原样；`GET` 该地址拿回同一份字节，`content-type: image/png`、`x-content-type-options: nosniff`；把图片 mtime 改老后删卡，清理生效，再取返回 404。

## 后续

- 说明目前只解析图片，仍是纯文本（不解析 Markdown 其余语法）；要支持加粗/链接/列表需要先定渲染器与安全边界。
- `task_board` 工具只能写文本说明，要让它插图需要工具参数直接带图片路径或 URL，另开卡。
- 孤儿图片只做「删卡后清理」这一层，未做按配额/定期清理。
