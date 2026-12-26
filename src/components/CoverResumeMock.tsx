import React from 'react';
import { AppstoreOutlined, CheckCircleOutlined, FileTextOutlined } from '@ant-design/icons';
import './CoverResumeMock.css';

export default function CoverResumeMock() {
  return (
    <div className="crm-stage" aria-hidden="true">
      <div className="crm-sheet crm-sheet-back" />
      <div className="crm-float">
        <div className="crm-sheet crm-sheet-front">
          <div className="crm-head">
            <span className="crm-avatar" />
            <span className="crm-head-info">
              <i className="crm-name" />
              <i className="crm-line crm-w60" />
            </span>
          </div>
          <i className="crm-band" />
          <div className="crm-entry">
            <i className="crm-entry-title crm-w40" />
            <span className="crm-bullet">
              <i className="crm-dot" />
              <i className="crm-line crm-flex" />
            </span>
            <span className="crm-bullet">
              <i className="crm-dot" />
              <i className="crm-line crm-flex" />
            </span>
            <span className="crm-bullet">
              <i className="crm-dot" />
              <i className="crm-line crm-flex crm-short" />
            </span>
          </div>
          <i className="crm-band" />
          <div className="crm-entry">
            <i className="crm-entry-title crm-w50" />
            <span className="crm-bullet">
              <i className="crm-dot" />
              <i className="crm-line crm-flex" />
            </span>
            <span className="crm-bullet">
              <i className="crm-dot" />
              <i className="crm-line crm-flex crm-short" />
            </span>
          </div>
          <div className="crm-chips">
            <i className="crm-chip-s" />
            <i className="crm-chip-s" />
            <i className="crm-chip-s" />
            <i className="crm-chip-s" />
          </div>
        </div>
      </div>
      <span className="crm-tag crm-tag-1">
        <CheckCircleOutlined /> 一页合并
      </span>
      <span className="crm-tag crm-tag-2">
        <AppstoreOutlined /> 8 套模板
      </span>
      <span className="crm-tag crm-tag-3">
        <FileTextOutlined /> A4 打印就绪
      </span>
    </div>
  );
}
