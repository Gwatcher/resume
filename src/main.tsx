import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'

// 部署用 HashRouter：build-server 是网关（fetch CDN 返 html），刷新时不知道前端路由，
// HashRouter 把路由放 hash（#/xxx），刷新只请求不变的主路径，前端路由从 hash 处理，刷新不 404。
ReactDOM.createRoot(document.getElementById('root')!).render(
    <HashRouter>
      <App />
    </HashRouter>,
)