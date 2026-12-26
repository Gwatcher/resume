# 易配全栈 React 模板

本仓库是易配全栈项目的技术模板。模板用于提供平台运行所需的技术栈、入口、构建和 SDK 约束；它不是业务需求，也不规定用户项目的页面、交互、数据内容或业务流程。

接入用户已有全栈项目时，始终以用户本地项目的功能代码为准：先创建易配 `html_dashboard` 模板并拉取到本地工作目录，再将用户项目的页面、组件、路由、样式和业务代码合并到本模板目录。不要因为本 README 改写或删减用户的业务功能。

## 技术栈

- React 18 + TypeScript
- Vite 4
- React Router 6，使用 `HashRouter`
- Ant Design 5
- `@didi/yipei-ai-sdk`

## 易配强约束

### 入口与路由

- 保留模板的 `src/main.tsx` / `src/main.jsx`，不要用用户项目入口覆盖它。
- 必须使用 `HashRouter` 或 `createHashRouter`。
- 禁止使用 `BrowserRouter` 或 `createBrowserRouter`，否则平台刷新和部署路径可能失效。
- 路由放在 `App.tsx` 或 `routes.tsx`，不要把业务路由写进 `main.tsx`。
- 新增页面、组件、样式和业务模块时，优先合并用户本地项目代码，再接入模板入口和路由。

### package.json 与构建

- 必须保留 React、Vite 和平台模板的构建能力。
- 模板中的 `scripts` 必须保留，尤其是 `dev`、`build`、`build:dev`、`build:prod`。
- 用户项目的依赖可以合并进模板的 `dependencies` / `devDependencies`。
- 不要删除 `@didi/yipei-ai-sdk`，也不要用用户项目的 scripts 覆盖模板 scripts。
- 业务代码合并完成后，使用 `npm run build` 验证。

### 数据与外部服务

- 使用本项目数据库时，按需从 `@didi/yipei-ai-sdk` 引入 `db`。
- 读取平台已绑定的外部 MCP 时，按需引入 `useMcp`。
- 不要在 React 中执行建表操作。
- 不要直接请求易配平台 `/api`；沙箱环境不能依赖平台 cookie。
- 用户原项目的后端目录、Express/Koa/Nest 等后端运行时不部署到易配前端项目中。
- 必须继续使用外部 API 时，保留前端调用并由用户自行处理 CORS、鉴权和外部服务可用性。

### 目录与上传

- 只合并用户项目的前端源码和必要的 lockfile。
- 禁止将 `node_modules`、`dist`、`build`、`.next`、`.git` 等目录或文件提交到易配项目。
- 不要覆盖模板的 `src/main.tsx` / `src/main.jsx`。
- `README.md` 只作为技术约束说明，不参与业务运行，也不替代用户项目的功能实现。

## 改造顺序

1. 以用户本地项目为功能基准，识别页面、组件、路由、样式、数据请求和后端目录。
2. 将用户前端代码合并到易配模板目录。
3. 按上述入口、路由、构建和 SDK 约束调整技术实现。
4. 保留用户功能，不因模板示例页面或示例布局替换用户业务页面。
5. 本地完成构建验证，再按易配 MCP 流程回写和预览。

如果模板没有本 README，仍按易配 Skill 和现有平台约束改造项目；README 不增加额外业务行为。
