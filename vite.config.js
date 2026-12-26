import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 极简 ESM 配置：仅保留 React 插件。
// 不引入 path / __dirname / server / build —— 这些在 Sandpack NodeBox 浏览器沙箱里
// 要么不可用、要么会触发 vite.config 编译时的 .timestamp.mjs 临时文件 ENOENT。
// 本地 dev 默认 5173 端口即可，无需在此指定。
//
// base：构建产物资源前缀。OE 构建时由 build.sh 注入 VITE_BASE
//   （形如 /static/acode_projects_static/项目名/），保证 CDN 子路径下资源路径完整。
//   本地 dev 不设 VITE_BASE，默认 '/' 即可。
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
})
