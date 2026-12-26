import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Button, message } from 'antd';
import { DownloadOutlined, PrinterOutlined } from '@ant-design/icons';
import InPagePrintDoc from '../components/resume/InPagePrintDoc';
import ResumePreviewPane from '../components/resume/ResumePreviewPane';
import ResumeStyleBar from '../components/resume/ResumeStyleBar';
import { printResume } from '../components/resume/printDocument';
import { exportResumePdf } from '../utils/exportPdf';
import { loadAccent, loadDraft, loadLayout, saveAccent, saveLayout } from '../components/resume/draft';
import type { ResumeLayout } from '../components/resume/draft';
import type { ResumeData } from '../components/resume/types';
import './ResumePreview.css';

export default function ResumePreview() {
  const [data, setData] = useState<ResumeData>(loadDraft);
  const [accent, setAccent] = useState(loadAccent);
  const [layout, setLayout] = useState<ResumeLayout>(loadLayout);
  const [printing, setPrinting] = useState(false);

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

  const [exporting, setExporting] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    if (printResume(data, accent, layout)) return;
    message.info('当前环境未允许打开新窗口，已改用页内打印；若无效请在发布后的站点使用');
    setPrinting(true);
  };

  return (
    <div className="rp-page">
      <div className="rp-toolbar">
        <div className="rp-toolbar-info">
          <span className="rp-title">看效果</span>
          <span className="rp-sub">实时展示当前草稿的简历排版；修改内容请到「简历生成器」</span>
        </div>
        <div className="rp-toolbar-actions">
          <ResumeStyleBar accent={accent} onAccentChange={setAccent} layout={layout} onLayoutChange={setLayout} />
          <Button
            icon={<DownloadOutlined />}
            loading={exporting}
            onClick={async () => {
              setExporting(true);
              try {
                await exportResumePdf({
                  data,
                  accent,
                  layout,
                  fitOnePage: layout.fitOnePage,
                  sheetEl: sheetRef.current?.querySelector('.resume-sheet') ?? null,
                });
              } finally {
                setExporting(false);
              }
            }}
          >
            下载 PDF
          </Button>
          <Button type="primary" icon={<PrinterOutlined />} onClick={handlePrint}>
            打印 / 导出 PDF
          </Button>
        </div>
      </div>

      <div className="rp-body" ref={sheetRef}>
        <ResumePreviewPane data={data} accent={accent} layout={layout} />
      </div>

      {printing &&
        createPortal(<InPagePrintDoc data={data} accent={accent} layout={layout} />, document.body)}
    </div>
  );
}
