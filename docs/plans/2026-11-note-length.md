# 卡片备注上限：4000 → 20000，超长改报错

> 状态：已实施（2026-11-26）。起因：11-24 改写营销卡提示词时，note 被静默截断在 4000 字，尾部「发布 / 帖子怎么写 / 验收标准 / 约束」整段丢失。

## 原来为什么是 4000

不是深思熟虑的约束，是加表单时的默认值：`client/app.jsx` 的新建表单 `maxLength: 4000`，Host 侧 `src/board.js` 两处 `text(note, 4000)` 跟着对齐。两者都只是 `slice(0, n)`，**超长不会报错，直接切掉**。

自动化卡的 note 更像「提示词」而不是「备注」，动辄三四千字；一旦超过就被腰斩，而且看起来像写入成功——11-25 那两轮自动化就是带着残缺提示词跑的。

## 改法

| 位置 | 改动 |
|---|---|
| `src/board.js` | 新增 `export const NOTE_MAX = 20000`；两处 `text(note, 4000)` 改用 `NOTE_MAX` |
| `src/board.js` | 新增 `noteOverflow(value)`：超限时返回「备注最多 20000 字，当前 N 字，请精简后再写入」 |
| `src/host.js` | HTTP `add` / `update` 与工具 `add` / `update` 四处，写入前先 `noteOverflow` 拦截，返回 `{ ok: false, error }` |
| `src/host.js` | `task_board` 工具的 note 字段描述补上「Up to 20000 characters; longer input is rejected」 |
| `client/app.jsx` | 表单 `maxLength` 同步 20000 |
| `client/app.jsx` + `client/styles.css` | 详情页备注改成独立类 `tb-prose-note`，`max-height: 320px` 滚动，避免长备注把面板撑爆（卡片列表本来就是 2 行 clamp） |

设计取舍：

- **上限而不是无上限**：note 存在单个 `board.json` 里，每次快照全量序列化，无上限迟早拖慢写入；20000 字对提示词足够，是旧值的 5 倍。
- **超长报错而不是截断**：截断是静默的数据丢失，模型看不到任何异常；报错能在当轮就让人精简。
- **Host 层保留截断兜底**：`normalizeTask` 读盘和 `update` 里的 `text(..., NOTE_MAX)` 仍在，防的是绕过工具/HTTP 直接写盘的脏数据，正常路径不会走到。

## 验证

- `npm test`：31 项全过，新增 `test/note-limit.test.mjs` 4 项——上限内放行、超限报错文案带字数、9000 字备注原样存取（旧上限下会被砍到 4000）、直接写入超长内容时截断到 20000。
- `node scripts/build.mjs`：`dist/client.js` 重新打包（100.7 KB）。
- 生效前提：本插件以 `link:` 装进 desktop profile，Host 半片改动需要重装一次 bundle 才会加载（见 [deploy.md](../deploy.md)「更新」）。

## 后续

- 两张营销情报卡的提示词仍保持压缩版（3484 / 3632 字）。上限提高后不必再挤，等下次要加规则时可以放宽写。
- 若以后确实需要更长，把 `NOTE_MAX` 提到 50000 前先看 `board.json` 体积：当前几十张卡，单文件仍是百 KB 级，问题不大。
