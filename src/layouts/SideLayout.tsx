import React, { useState } from 'react';
import { Layout, Menu, Button } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { menuItems } from '../routes';

const { Sider, Header, Content } = Layout;

const SideLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider theme="light" width={220} collapsible collapsed={collapsed} onCollapse={setCollapsed} trigger={null} style={{ borderRight: '1px solid var(--c-hairline)', background: 'var(--c-canvas)' }}>
        <div style={{ height: 56, color: 'var(--c-ink)', fontSize: 15, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', whiteSpace: 'nowrap', borderBottom: '1px solid var(--c-hairline)' }}>{collapsed ? 'resume'.slice(0,1) : 'resume'}</div>
        <Menu theme="light" mode="inline" selectedKeys={[location.pathname]} items={menuItems} onClick={({ key }) => navigate(key)} style={{ borderRight: 0 }} />
      </Sider>
      <Layout>
        <Header style={{ background: 'var(--c-canvas)', padding: '0 16px', display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--c-hairline)', height: 56 }}>
          <Button type="text" icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />} onClick={() => setCollapsed(!collapsed)} style={{ fontSize: 16, width: 40, height: 40 }} />
        </Header>
        <Content style={{ margin: 0, padding: 24, background: 'var(--c-canvas-soft)', minHeight: 360 }}>{children}</Content>
      </Layout>
    </Layout>
  );
};
export default SideLayout;