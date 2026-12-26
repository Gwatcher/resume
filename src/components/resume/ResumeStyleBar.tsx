import React from 'react';
import { Button, Popover, Segmented } from 'antd';
import { AppstoreOutlined, LayoutOutlined } from '@ant-design/icons';
import { ACCENTS } from './draft';
import type { ResumeLayout } from './draft';
import { TEMPLATES } from './templates';
import './ResumeStyleBar.css';

interface ResumeStyleBarProps {
  accent: string;
  onAccentChange: (accent: string) => void;
  layout: ResumeLayout;
  onLayoutChange: (layout: ResumeLayout) => void;
}

export default function ResumeStyleBar({ accent, onAccentChange, layout, onLayoutChange }: ResumeStyleBarProps) {
  const set = (patch: Partial<ResumeLayout>) => onLayoutChange({ ...layout, ...patch });

  const templatePanel = (
    <div className="rst-panel">
      {TEMPLATES.map((t) => {
        const active =
          t.accent === accent &&
          t.layout.theme === layout.theme &&
          t.layout.header === layout.header &&
          t.layout.avatarShape === layout.avatarShape &&
          t.layout.avatarSide === layout.avatarSide &&
          t.layout.headerLine === layout.headerLine &&
          t.layout.fitOnePage === layout.fitOnePage &&
          t.layout.titleStyle === layout.titleStyle &&
          t.layout.density === layout.density;
        const isBar = t.layout.titleStyle === 'bar';
        return (
          <button
            key={t.key}
            type="button"
            className={`rst-card${active ? ' is-active' : ''}`}
            onClick={() => {
              onAccentChange(t.accent);
              onLayoutChange(t.layout);
            }}
          >
            <span className={`rst-thumb${t.layout.theme === 'sidebar' ? ' rst-thumb-side' : ''}`}>
              <span className="rst-thumb-band" style={{ background: t.accent }} />
              <span className="rst-thumb-name" style={isBar ? { background: t.accent } : undefined} />
              <span className="rst-thumb-line" />
              <span className="rst-thumb-line short" />
              <span className="rst-thumb-line" />
            </span>
            <span className="rst-name">{t.name}</span>
            <span className="rst-desc">{t.desc}</span>
          </button>
        );
      })}
    </div>
  );

  const layoutPanel = (
    <div className="rsb-panel">
      <div className="rsb-group">
        <span className="rsb-label">整体版式</span>
        <Segmented
          value={layout.theme}
          onChange={(v) => set({ theme: v as ResumeLayout['theme'] })}
          options={[
            { label: '单栏经典', value: 'classic' },
            { label: '双栏侧边', value: 'sidebar' },
          ]}
        />
      </div>
      <div className="rsb-group">
        <span className="rsb-label">页眉对齐</span>
        <Segmented
          value={layout.header}
          onChange={(v) => set({ header: v as ResumeLayout['header'] })}
          options={[
            { label: '靠左', value: 'left' },
            { label: '居中', value: 'center' },
            { label: '靠右', value: 'right' },
          ]}
        />
      </div>
      <div className="rsb-group">
        <span className="rsb-label">头像位置</span>
        <Segmented
          value={layout.avatarSide}
          onChange={(v) => set({ avatarSide: v as ResumeLayout['avatarSide'] })}
          options={[
            { label: '靠左', value: 'left' },
            { label: '靠右', value: 'right' },
          ]}
        />
      </div>
      <div className="rsb-group">
        <span className="rsb-label">头像形状</span>
        <Segmented
          value={layout.avatarShape}
          onChange={(v) => set({ avatarShape: v as ResumeLayout['avatarShape'] })}
          options={[
            { label: '圆形', value: 'circle' },
            { label: '方形', value: 'square' },
          ]}
        />
      </div>
      <div className="rsb-group">
        <span className="rsb-label">页眉分割线</span>
        <Segmented
          value={layout.headerLine ? 'on' : 'off'}
          onChange={(v) => set({ headerLine: v === 'on' })}
          options={[
            { label: '隐藏', value: 'off' },
            { label: '显示', value: 'on' },
          ]}
        />
      </div>
      <div className="rsb-group">
        <span className="rsb-label">标题样式</span>
        <Segmented
          value={layout.titleStyle}
          onChange={(v) => set({ titleStyle: v as ResumeLayout['titleStyle'] })}
          options={[
            { label: '经典线', value: 'underline' },
            { label: '色块', value: 'bar' },
          ]}
        />
      </div>
      <div className="rsb-group">
        <span className="rsb-label">内容密度</span>
        <Segmented
          value={layout.density}
          onChange={(v) => set({ density: v as ResumeLayout['density'] })}
          options={[
            { label: '紧凑', value: 'compact' },
            { label: '标准', value: 'standard' },
            { label: '宽松', value: 'relaxed' },
          ]}
        />
      </div>
      <div className="rsb-group">
        <span className="rsb-label">合并为一页</span>
        <Segmented
          value={layout.fitOnePage ? 'on' : 'off'}
          onChange={(v) => set({ fitOnePage: v === 'on' })}
          options={[
            { label: '关闭', value: 'off' },
            { label: '开启', value: 'on' },
          ]}
        />
      </div>
    </div>
  );

  return (
    <div className="rsb-bar">
      <span className="rsb-label">主题色</span>
      <div className="rsb-swatches">
        {ACCENTS.map((c) => (
          <button
            key={c}
            type="button"
            aria-label={`主题色 ${c}`}
            className={`rsb-swatch${c === accent ? ' is-active' : ''}`}
            style={{ background: c }}
            onClick={() => onAccentChange(c)}
          />
        ))}
      </div>
      <Popover content={templatePanel} trigger="click" placement="bottomLeft">
        <Button icon={<AppstoreOutlined />}>模板</Button>
      </Popover>
      <Popover content={layoutPanel} trigger="click" placement="bottomLeft">
        <Button icon={<LayoutOutlined />}>排版</Button>
      </Popover>
    </div>
  );
}
