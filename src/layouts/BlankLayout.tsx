import React from 'react';

/**
 * 无导航看板布局
 * 纯展示区，适合数据看板/单页大屏。无侧边/顶部导航，内容铺满。
 */
const BlankLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div style={{ minHeight: '100vh', padding: 24 }}>{children}</div>;
};

export default BlankLayout;
