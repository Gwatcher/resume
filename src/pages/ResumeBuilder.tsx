import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { Button, Popconfirm, message } from 'antd';
import { ClearOutlined, EyeOutlined, PrinterOutlined, ReloadOutlined } from '@ant-design/icons';
import InPagePrintDoc from '../components/resume/InPagePrintDoc';
import ResumeEditor from '../components/resume/ResumeEditor';
import ResumeStyleBar from '../components/resume/ResumeStyleBar';
import { printResume } from '../components/resume/printDocument';
import { loadAccent, loadDraft, loadLayout, saveAccent, saveDraft, saveLayout } from '../components/resume/draft';
import type { ResumeLayout } from '../components/resume/draft';
import { DEFAULT_RESUME, EMPTY_RESUME } from '../components/resume/types';
import type { ResumeData } from '../components/resume/types';
import './ResumeBuilder.css';

export default function ResumeBuilder() {
  const [data, setData] = useState<ResumeData>(loadDraft);
  const [accent, setAccent] = useState(loadAccent);
  const [layout, setLayout] = useState<ResumeLayout>(loadLayout);
  const [printing, setPrinting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    saveDraft(data);
  }, [data]);

  useEffect(() => {
    saveAccent(accent);
  }, [accent]);

  useEffect(() => {
    saveLayout(layout);
  }, [layout]);

  useEffect(() => {
    if (!printing) return;
    const finish = () => setPrinting(false);
    window.addEventListener('afterprint', finish);
    const timer = window.setTimeout(() => window.print(), 120);
    return () => {
      window.removeEventListener('afterprint', finish);
      window.clearTimeout(timer);
    };
  }, [printing]);

  const handlePrint = () => {
    if (printResume(data, accent, layout)) return;
    message.info('当前环境未允许打开新窗口，已改用页内打印；若无效请在发布后的站点使用');
    setPrinting(true);
  };

  return (
    <div className="rb-page">
      <div className="rb-toolbar">
        <div className="rb-toolbar-info">
          <span className="rb-title">简历生成器</span>
          <span className="rb-sub">在这里填写内容，点右上角「看效果」查看简历排版</span>
        </div>
        <div className="rb-toolbar-actions">
          <ResumeStyleBar accent={accent} onAccentChange={setAccent} layout={layout} onLayoutChange={setLayout} />
          <Button icon={<ReloadOutlined />} onClick={() => setData(DEFAULT_RESUME)}>
            恢复示例
          </Button>
          <Popconfirm title="确定清空所有内容吗？" okText="清空" cancelText="取消" onConfirm={() => setData(EMPTY_RESUME)}>
            <Button icon={<ClearOutlined />}>清空</Button>
          </Popconfirm>
          <Button type="primary" ghost icon={<EyeOutlined />} onClick={() => navigate('/resume-preview')}>
            看效果
          </Button>
          <Button icon={<PrinterOutlined />} onClick={handlePrint}>
            打印 / 导出 PDF
          </Button>
        </div>
      </div>

      <div className="rb-editor">
        <ResumeEditor data={data} onChange={setData} />
      </div>

      {printing &&
        createPortal(<InPagePrintDoc data={data} accent={accent} layout={layout} />, document.body)}
    </div>
  );
}
