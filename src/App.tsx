import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import './global.css';
import Layout from './layouts/SideLayout';
import { routes } from './routes';

const App: React.FC = () => {
  return (
    <ConfigProvider>
      <Layout>
        <Routes>
          {routes.map((r) => (
            <Route key={r.path} path={r.path} element={r.element} />
          ))}
        </Routes>
      </Layout>
    </ConfigProvider>
  );
};
export default App;