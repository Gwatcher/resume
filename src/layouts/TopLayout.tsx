import React from 'react';
import { Layout, Menu } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import type { MenuProps } from 'antd';

const { Header, Content } = Layout;

/**
 * 顶部导航布局（浅色主题）
 * 新增页面时：在 routes 里注册路由，并在下方 menuItems 里加一项即可自动出现在顶部导航。
 */
const menuItems: MenuProps['items'] = [
  { key: '/', label: '首页' },
  // 新增菜单项写这里，例如：{ key: '/users', label: '用户管理' }
];

const TopLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', background: '#fff', borderBottom: '1px solid #f0f0f0', padding: '0 24px' }}>
        <div style={{ color: '#1e293b', fontSize: 16, fontWeight: 600, marginRight: 32 }}>我的应用</div>
        <Menu
          theme="light"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          style={{ minWidth: 360, flex: 1, borderBottom: 'none' }}
        />
      </Header>
      <Content style={{ margin: 0, padding: 24, background: '#f5f7fa', minHeight: 360 }}>
        {children}
      </Content>
    </Layout>
  );
};

export default TopLayout;
