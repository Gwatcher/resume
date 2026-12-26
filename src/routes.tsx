import React from 'react';
import { EyeOutlined, FormOutlined, HomeOutlined } from '@ant-design/icons';
import ResumeCover from './pages/ResumeCover';
import ResumeBuilder from './pages/ResumeBuilder';
import ResumePreview from './pages/ResumePreview';

/**
 * 统一路由配置（路由 + 菜单元数据）
 * 加新页面只需在这里加一项：路由和侧边栏导航自动生效，不用改 App.tsx / SideLayout。
 *
 * 字段说明：
 * - path: 路由路径
 * - label: 导航菜单显示名（不显示在导航的页面留空或设 showInMenu:false）
 * - element: 路由组件
 * - showInMenu: 是否出现在侧边栏（默认 true；登录页/详情页等设 false）
 * - icon: 菜单图标（可选，ReactNode）
 */
export interface RouteConfig {
  path: string;
  label?: string;
  element: React.ReactNode;
  showInMenu?: boolean;
  icon?: React.ReactNode;
}

export const routes: RouteConfig[] = [
  { path: '/', label: '首页', element: <ResumeCover />, icon: <HomeOutlined /> },
  { path: '/resume-builder', label: '简历生成器', element: <ResumeBuilder />, icon: <FormOutlined /> },
  { path: '/resume-preview', label: '看效果', element: <ResumePreview />, icon: <EyeOutlined /> },
  { path: '*', element: <ResumeCover />, showInMenu: false },
];

/** 导航菜单项（自动从 routes 生成，showInMenu !== false 的才出现） */
export const menuItems = routes
  .filter((r) => r.showInMenu !== false && r.label)
  .map((r) => ({ key: r.path, label: r.label, icon: r.icon }));
