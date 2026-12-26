// 本地调试用 Vite 配置（复制本文件为 vite.config.local.js 并填入令牌后使用）。
//
// 用途：本地 5173 开发时，把 /api 请求代理到易配线上 server，带上项目级开发令牌，
// 让本地能调通线上建好的 API 代理凭据（本地开发、线上调试）。
//
// 用法：
//   1. 在易配项目「设置 → 开发令牌」创建令牌，复制明文
//   2. 复制本文件为 vite.config.local.js：cp vite.config.local.example.js vite.config.local.js
//   3. 在 vite.config.local.js 里填入 YIPEI_DEV_TOKEN（或从 env 读，见下）
//   4. 启动：npx vite --config vite.config.local.js  （或加到 package.json 的 dev:local 脚本）
//
// ⚠️ vite.config.local.js 已在 .gitignore，令牌不会进 git。
// ⚠️ 不要改 vite.config.js（它在 Sandpack 沙箱里跑，加 server 配置会破坏沙箱预览）。
//
// 令牌是项目级凭证：只对当前项目有效，权限只读+转发，可在设置页吊销。
// 详见 skill sdk-api-proxy.md「本地调试」节。

import { defineConfig, mergeConfig } from 'vite'
import react from '@vitejs/plugin-react'
import baseConfig from './vite.config.js'

// 项目级开发令牌（从易配项目「设置 → 开发令牌」创建）。建议从 env 读，避免明文写死：
const YIPEI_DEV_TOKEN = process.env.YIPEI_DEV_TOKEN
// 项目 ID（get_project 拿到的，或从平台项目 URL 取）
const YIPEI_PROJECT_ID = process.env.YIPEI_PROJECT_ID

export default mergeConfig(baseConfig, defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // 转发端点：页面 fetch('/api/projects/<id>/api-proxy/<凭据名>/<上游路径>')
      // 线上经 build-server 代理，/api 前缀会被剥掉转给 server。
      // 这里代理到线上 server，/api 前缀保留（build-server 会处理）。
      '/api': {
        target: 'https://yipei-ai.intra.xiaojukeji.com',
        changeOrigin: true,
        configure: (proxy) => {
          proxy.on('proxyReq', (proxyReq) => {
            if (YIPEI_DEV_TOKEN) {
              proxyReq.setHeader('x-yipei-dev-token', YIPEI_DEV_TOKEN)
            }
          })
        },
      },
    },
  },
}))
