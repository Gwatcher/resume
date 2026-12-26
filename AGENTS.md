# 项目开发约定

<!-- YIPEI:CORE:START v=2 -->
## 数据调用硬规则（平台统一规范,v2）

- 多表数据要一起展示时 → **必须用 `db.join`**，禁止「分别 query 两张表再在前端 filter/merge 拼关联」（拉双份全量数据、慢且费流量）；
- 禁止在循环里逐条 `db.query`（N+1 查询，列表稍大就卡死）→ 改成一次 `db.join` 或 `filter: { id: { in: [...] } }`；
- 统计/计数/汇总 → **必须用 `db.aggregate`**，禁止 `db.query` 拉全表到前端 `reduce`/循环累加；
- **列表查询必须收窄列**：列表页 `db.query` 必须显式传 `select: [展示列]`（只取当前页面渲染用到的列），禁止不传 select 默认拉全字段——宽表/含长文本字段的表，全字段返回会让响应体膨胀几十倍（50 行 × 1KB = 50KB+）；
- **详情数据点击再查**：列表项的长文本/富文本/大 JSON 字段（描述、内容、配置等）**不要随列表一起返回**——列表只带摘要字段，完整详情在用户**点击查看详情时**按 id 单独 `db.query(表, { filter: { id }, select: [...] })` 拉取（弹窗或详情页展示）；
- **批量删除用 `db.deleteBatch(表, ids.map(id => ({ id })))` 或 `db.delete(表, { id: { in: [...] } })`**（一条 SQL 原子删，上限 200）——禁止在循环里逐条 `db.delete`（N+1 删除）。

<!-- YIPEI:CORE:END -->

---

本项目是易配（yipei-ai）平台的全栈项目：React 18 + TypeScript + Vite 4 + React Router 6 + Ant Design 5。
代码与平台通过 git 双向同步：本地改完 `git push` 回平台，平台「草稿预览」验证效果。

<!-- YIPEI:TEMPLATE:START v=6 -->
## 硬约束（违反会导致平台预览/发布失败）

- 路由必须用 `HashRouter`（已在 `src/main.tsx` 配置），**禁止** `BrowserRouter` / `createBrowserRouter`。
- 不要修改 `src/main.tsx` 和 `vite.config.js`。
- 不要删除或降级 `@didi/yipei-ai-sdk`，不要改 `package.json` 的 `scripts`。
- **版本锁定 React 18 + Vite 4**：不要升级或改动 `react`、`react-dom`、`@types/react`、`vite`、`@vitejs/plugin-react`、`antd` 的版本。不要用 React 19 才有的写法：`use()`、`useActionState`、`useOptimistic`、`useFormStatus`、`<form action={函数}>`；组件接收 `ref` 必须用 `forwardRef`（19 的"ref 当普通 prop"在 18 拿不到）；Context 写 `<Ctx.Provider value={...}>`，不要写 `<Ctx value={...}>`；页面标题用 `document.title`，不要在组件里渲染 `<title>`/`<meta>`。
- 不要在 React 代码里建表/删表/改表结构，表结构由平台管理。
- 不要直接请求易配平台自身的 `/api`；**业务数据走 SDK**（`db`/`useMcp`）。**例外**：调用已在「项目设置 → API 凭据」登记的第三方 HTTP 接口，走平台转发路径 `fetch('/api/projects/<projectId>/api-proxy/<凭据名>/<上游路径>')`（鉴权由平台注入，代码里不出现密钥）。
- **删文件前先清理引用**：删除任何组件/页面前，先搜索所有引用它的文件（`routes.tsx` 的 import、其他页面的引用），全部清理后再删；删后 grep 确认无残留，不留死文件。
- **Shell 变量与字符串比较必须加引号**：写 `*.sh`、`Dockerfile`、`package.json` scripts 等 shell 片段时，条件判断一律写成 `[ "$var" = "value" ]`（变量**永远**带双引号）；判空/非空用 `[ -z "$var" ]` / `[ -n "$var" ]`。❌ `[ $var = "" ]`——变量为空时展开成 `[ = "" ]` 直接语法错，构建挂。

## 路由与页面（核心机制）

- **新页面两步**：① `src/pages/` 建页面组件 → ② `src/routes.tsx` 的 `routes` 数组加一项 `{ path, label, element, icon?, showInMenu? }`。菜单自动从 routes 生成——**不要改 `App.tsx` / `SideLayout` 的 `<Routes>` 循环与菜单逻辑**，`routes.tsx` 是唯一入口。（`icon` 可传 antd 图标节点作菜单图标；`showInMenu: false` 让页面不进侧边栏）
- 不需要进侧边栏的页面设 `showInMenu: false`（如详情页、登录页）。
- **改造模板自带页面直接覆盖原文件**：模板的 `Home.tsx` 就是你的首页，按需求重写其内容；不要另建 `Home copy.tsx` 之类的副本——同一功能只保留一个文件，废弃副本删除。
- **多页面任务先写计划**：需求涉及 ≥2 个页面或整站改造时，先在项目根 `.yipei/plan.md` 写任务清单（页面列表 + 每页形态说明 + 全局风格约定 + 数据层安排 + 验收点），逐项完成逐项打勾（`- [x]`）；跨轮开发先读该文件恢复进度，不凭记忆。纯样式/文案微调不用更新计划。
- 页面路由挂载在 `App.tsx` 的 `<Routes>` 循环里，新增页面**只改 `routes.tsx`**，不要动挂载结构。

## 代码规范

- import 与使用一一对应：用到的 antd 组件/图标在文件顶部显式 `import`；import 的 css/组件文件必须真实存在，不留多余 import。
- 不留占位符注释与注释掉的旧代码；类型定义了就要使用（不写 `useState<any>`），列表数据定义 `interface` 标注。
- JSX 标签配对闭合；修改已有代码保持语法完整单元（如整段替换，不留半截标签）。
- 函数组件 + Hooks；组件 `export default function`、文件名 PascalCase，工具函数 `export const` + camelCase。
- 列表渲染给稳定 `key`（业务 id，不用数组 index）。
- 页面超 ~120 行或出现 3 个以上重复结构块时，拆子组件到 `src/components/`；业务逻辑抽 `hooks`/`utils`；跨页面类型放 `src/types/`。
- 样式复用 `src/global.css` 的 CSS 变量（颜色/间距 token），不写死色值；页面私有样式单独 `.css` 文件。
- antd 组件走官方 API（Form/Table/Modal），不手搓表单控件；异步用 `async/await`；路由跳转用 `useNavigate`/`<Link>`。

## 本地开发须知

- 依赖装内网 registry（已配 `.npmrc`），直接 `npm install`，不要换源。
- `npm run dev` 本地起页面；**提交前跑 `npm run build` 确认能过**（本地没有平台的构建服务，编译通过是上线前的唯一防线）。
- **本地跑不通平台能力是正常的**，不要试图 mock 或绕过：
  - `db`（项目业务库）、`useMcp`（外部 MCP）本地不可用，只能在平台草稿预览里验证。
  - 涉及这些能力的页面，本地只保证编译通过 + UI 正常渲染，数据部分到平台预览验收。

## 平台数据能力（@didi/yipei-ai-sdk）

```ts
import { db, useMcp } from '@didi/yipei-ai-sdk';

// 查询：filter 支持等值 + 操作符 { gte/gt/lte/lt/in/like }
const rows = await db.query('orders', { select: ['id', 'status'], filter: { status: 'paid', amount: { gte: 100 } }, limit: 50, orderBy: 'created_at', orderDesc: true });
// 多表关联首选 db.join（禁止「分别 query 再前端拼」）：
await db.join('orders', { joins: [{ table: 'order_items', on: 'order_items.order_id = orders.id', type: 'LEFT' }], select: 'orders.id, orders.order_no, order_items.product', filter: { 'orders.status': 'paid' }, order: 'orders.id DESC', limit: 50 });
// 已建外键时的简写（次选，等价关联）：
await db.queryRelated('orders', { select: '*,order_items(*)', filter: { status: 'paid' } });
// 统计/计数/汇总必须用 aggregate（禁止拉全表到前端算）：
await db.aggregate('orders', { select: 'status, count(*)::int AS cnt, sum(amount)::float AS total', groupBy: ['status'] });
// 写入 / 更新 / 删除
await db.insert('orders', [{ title: 'a', status: 'paid' }]);
await db.update('orders', { id: 1 }, { status: 'done' });
await db.delete('orders', { id: 1 });
// 批量删除用 deleteBatch 或 delete + in（一条 SQL，禁止循环逐条删）：
await db.deleteBatch('orders', [{ id: 1 }, { id: 2 }]);
await db.delete('orders', { id: { in: [1, 2, 3] } });
```

- 多表数据一起展示：**必须用 `db.join`**（已建外键可用 `queryRelated` 简写），禁止分别 query 两张表再在前端 filter/merge 拼关联。
- **外部 MCP 数据用 `useMcp`**：页面打开就加载时传初始参数 `useMcp('工具名', { 参数 })`，SDK 挂载时自动执行一次，不要再写 `useEffect` 调 `execute`；用户操作后才加载时不传初始参数，在事件里 `execute({ 参数 })`。失败时展示 `error` 并放「重试」按钮，不要在 error/空数据分支里自动重试。
- **返回是 markdown 表格字符串时**（取数类工具如 nl2data 返回 `{ markdown, sql }`，`data.data` 是空的）：`parseMarkdownTable(data?.markdown ?? '', { typed: true })` 解析成对象数组（数字列转 number，列名以表头为准），原样展示用 `renderMarkdown(md)`；两者都从 `@didi/yipei-ai-sdk` 导入，不要自己写正则或装 marked。
- 文件/图片上传用 `window.__yipei.upload(file)`（返回公网 URL）。**只在发布后的全栈站点注入**，本地开发与平台草稿预览都没有——用前必须探测 `typeof (window as any).__yipei?.upload === 'function'`，不可用时降级为 `URL.createObjectURL(file)` 本地展示并提示"上传将在发布后生效"，不要当硬依赖阻断页面。禁止引入第三方图床/oss。

## 与平台同步

- 工作分支为 `dev`，在 `dev` 上提交和 push；`master` 是生产分支，发布生产由用户在平台操作。
- push 前先 `git pull --rebase`，避免 non-fast-forward。
- push 后在平台打开「草稿预览」验收数据相关功能。
<!-- YIPEI:TEMPLATE:END -->

---

<!-- 以下为项目自定义内容,平台同步时不会覆盖 -->

（此处写本项目的自定义开发约定——业务规范、团队约定、特殊说明等。平台同步规范时不会覆盖本区域；本地 AI 工具与平台 AI 都会读到。）
