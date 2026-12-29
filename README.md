# AI 福利社

收集免费 AI 工具、会员、额度与限时福利，访客投票验证（可行 / 已失效 / 举报骗局），状态自动升级：
待验证 → 有人验证可行（≥1）→ 多人验证可行（≥3）；失效/风险标红。
投稿即上墙；索要密码/验证码/私钥/先交钱的投稿会被自动拦截。

技术：Cloudflare Workers + D1（SQLite）+ 静态前端（`public/index.html`，无外部请求）。
动效组件：投票盖章、验证进度环、票券卡翻面看步骤、详情抽屉步骤勾选清单、
翻牌式截止倒计时、验证动态 ticker、筛选滑动指示器、⌘K 搜索高亮、投稿飞入定位。

## 本地运行

```bash
npm install
npm run db:init:local   # 本地 D1 建表
npm run dev             # wrangler dev --local，打开 http://localhost:8787
```

首次打开页面时若库为空，前端会自动调用 `POST /api/seed` 导入 `seed.json` 的 31 条路子（幂等，库非空跳过）。

## 部署到 Cloudflare

```bash
npx wrangler login
npx wrangler d1 create yangmao-verify-db
# 把输出的 database_id 填进 wrangler.toml 的 REPLACE_WITH_D1_DATABASE_ID
npm run db:init         # 远程 D1 建表
npm run deploy          # 部署 Worker + 静态资源
```

部署后打开 `https://yangmao-verify.<你的子域>.workers.dev`，首次访问自动导入种子数据。

## API

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/api/leads` | 全部路子（含票数、留言、状态、统计） |
| POST | `/api/leads` | 投稿（防骗拦截校验，绑卡自动打标签） |
| POST | `/api/leads/:id/vote` | 投票 `{kind: feasible\|invalid\|risk, voter}`，同 voter 改票覆盖 |
| POST | `/api/leads/:id/comments` | 验证留言 `{nickname, result, body}` |
| POST | `/api/seed` | 空库时导入 seed.json（幂等） |

## 结构

```
src/worker.js     Worker API
public/index.html 单页前端（内联 CSS/JS）
schema.sql        D1 建表
seed.json         31 条初始路子
wrangler.toml     Workers + D1 + assets 配置
```
