import type { ResumeLayout } from './draft';

export interface ResumeTemplate {
  key: string;
  name: string;
  desc: string;
  accent: string;
  layout: ResumeLayout;
}

const HEADER_BASE = {
  avatarShape: 'circle',
  avatarSide: 'left',
  headerLine: false,
  fitOnePage: false,
} as const;

export const TEMPLATES: ResumeTemplate[] = [
  {
    key: 'classic-blue',
    name: '蓝鲸·经典',
    desc: '单栏 · 标准密度',
    accent: '#1d39c4',
    layout: { ...HEADER_BASE, theme: 'classic', header: 'left', titleStyle: 'underline', density: 'standard' },
  },
  {
    key: 'classic-teal',
    name: '青屿',
    desc: '单栏 · 居中页眉',
    accent: '#0f766e',
    layout: { ...HEADER_BASE, theme: 'classic', header: 'center', titleStyle: 'underline', density: 'standard' },
  },
  {
    key: 'classic-red',
    name: '朱砂',
    desc: '单栏 · 色块标题',
    accent: '#b03a2e',
    layout: { ...HEADER_BASE, theme: 'classic', header: 'center', titleStyle: 'bar', density: 'standard' },
  },
  {
    key: 'classic-amber',
    name: '琥珀',
    desc: '单栏 · 宽松大气',
    accent: '#b45309',
    layout: { ...HEADER_BASE, theme: 'classic', header: 'left', titleStyle: 'bar', density: 'relaxed' },
  },
  {
    key: 'classic-ink',
    name: '玄墨',
    desc: '单栏 · 紧凑 · 内容多首选',
    accent: '#1f1f1f',
    layout: { ...HEADER_BASE, theme: 'classic', header: 'left', titleStyle: 'underline', density: 'compact' },
  },
  {
    key: 'side-blue',
    name: '双子·海蓝',
    desc: '双栏侧边 · 分区清晰',
    accent: '#1668a8',
    layout: { ...HEADER_BASE, theme: 'sidebar', header: 'left', titleStyle: 'underline', density: 'standard' },
  },
  {
    key: 'side-purple',
    name: '双子·紫藤',
    desc: '双栏侧边 · 色块标题',
    accent: '#6b4fa0',
    layout: { ...HEADER_BASE, theme: 'sidebar', header: 'left', titleStyle: 'bar', density: 'standard' },
  },
  {
    key: 'side-rose',
    name: '双子·玫红',
    desc: '双栏侧边 · 紧凑',
    accent: '#c23970',
    layout: { ...HEADER_BASE, theme: 'sidebar', header: 'left', titleStyle: 'bar', density: 'compact' },
  },
];
