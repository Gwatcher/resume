import React from 'react';
import { Button } from 'antd';
import {
  AppstoreOutlined,
  ArrowRightOutlined,
  CheckOutlined,
  CodeOutlined,
  CompressOutlined,
  EyeOutlined,
  FormOutlined,
  LayoutOutlined,
  PrinterOutlined,
  SaveOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { ACCENTS } from '../components/resume/draft';
import CoverResumeMock from '../components/CoverResumeMock';
import './ResumeCover.css';

interface Feature {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

const FEATURES: Feature[] = [
  { icon: <FormOutlined />, title: '结构化分区编辑', desc: '基本信息、教育、工作、项目、技能逐区填写，不用再纠结格式和排版顺序' },
  { icon: <AppstoreOutlined />, title: '8 套精选模板', desc: '经典单栏、双栏侧边一键换装，再配任意主题色，整套风格立刻不一样' },
  { icon: <LayoutOutlined />, title: '排版自由调节', desc: '页眉对齐、头像样式、标题风格、内容密度全部实时可调，所见即所得' },
  { icon: <CompressOutlined />, title: '一键合并一页', desc: '内容超过一页也不用删：字号与间距自动整体缩排，稳稳收进一页' },
  { icon: <PrinterOutlined />, title: '打印即 PDF', desc: 'A4 打印级排版与页边距，浏览器里「另存为 PDF」就能直接投递' },
  { icon: <CodeOutlined />, title: 'Markdown 快写', desc: '经历描述支持要点列表、加粗、表格，几分钟写完一段漂亮的项目经历' },
  { icon: <EyeOutlined />, title: '实时所见即所得', desc: '左边写内容、右边看效果，每改一处立刻刷新，不用来回切换预览' },
  { icon: <SaveOutlined />, title: '草稿自动保存', desc: '内容与排版偏好自动留存，关掉页面下次打开接着写，一点不丢' },
];

const STEPS = [
  { title: '打开生成器，填内容', desc: '按分区把经历填进去，描述支持 Markdown 要点语法，写起来很快' },
  { title: '挑模板，调排版', desc: '换模板、换主题色、调密度；内容多就打开「合并一页」，自动收进一页' },
  { title: '打印，导出 PDF', desc: '打印视图按 A4 排好页边距，选「另存为 PDF」即可直接投递' },
];

const TEMPLATE_NAMES = ['蓝鲸·经典', '青屿', '朱砂', '琥珀', '玄墨', '双子·海蓝', '双子·紫藤', '双子·玫红'];

const HERO_POINTS = ['8 套精选模板', '一键合并一页', '打印即 PDF', '内容自动保存'];

export default function ResumeCover() {
  const navigate = useNavigate();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="cover-page">
      <header className="cv-nav">
        <span className="cv-logo">
          <span className="cv-logo-mark" />
          简历工坊
        </span>
        <nav className="cv-nav-links">
          <button type="button" onClick={() => scrollTo('features')}>功能亮点</button>
          <button type="button" onClick={() => scrollTo('steps')}>快速上手</button>
          <button type="button" onClick={() => scrollTo('templates')}>模板配色</button>
        </nav>
        <Button type="primary" className="cv-btn" onClick={() => navigate('/resume-builder')}>
          免费开始制作
        </Button>
      </header>

      <section className="cv-hero">
        <div className="cv-hero-copy">
          <span className="cv-badge">免费 · 无需注册 · 打开即用</span>
          <h1>
            三分钟，做出一份
            <br />
            <em>让 HR 停下来</em>的简历
          </h1>
          <p className="cv-hero-sub">
            分区填写经历，模板一键换装，内容再多也能合并进一页；全程所见即所得，打印即得投递级
            PDF。
          </p>
          <div className="cv-hero-actions">
            <Button type="primary" size="large" className="cv-btn" onClick={() => navigate('/resume-builder')}>
              立即制作简历 <ArrowRightOutlined />
            </Button>
            <Button size="large" className="cv-btn-ghost" onClick={() => navigate('/resume-preview')}>
              先看看效果
            </Button>
          </div>
          <ul className="cv-hero-points">
            {HERO_POINTS.map((p) => (
              <li key={p}>
                <CheckOutlined /> {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="cv-hero-visual">
          <CoverResumeMock />
        </div>
      </section>

      <section className="cv-section" id="features">
        <p className="cv-kicker">功能亮点</p>
        <h2>把「排版」这件麻烦事，全部交给工具</h2>
        <p className="cv-section-sub">你只管写好内容；字体、间距、分页这些琐碎活儿，一样都不用你操心。</p>
        <div className="cv-features">
          {FEATURES.map((f) => (
            <div className="cv-feat" key={f.title}>
              <span className="cv-feat-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cv-section" id="steps">
        <p className="cv-kicker">快速上手</p>
        <h2>三步，从空白到能投递的简历</h2>
        <p className="cv-section-sub">不用看教程，打开就会用；整个过程比泡一杯咖啡还短。</p>
        <div className="cv-steps">
          {STEPS.map((s, i) => (
            <div className="cv-step" key={s.title}>
              <span className="cv-step-no">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cv-section" id="templates">
        <p className="cv-kicker">模板配色</p>
        <h2>8 套模板 × 任意主题色，点一下整套换装</h2>
        <p className="cv-section-sub">沉稳蓝、内敛青、热忱红……总有一款贴合你的气质。点任意色卡，直接去试。</p>
        <div className="cv-templates">
          {ACCENTS.map((c) => (
            <button
              type="button"
              key={c}
              className="cv-mini"
              style={{ background: c }}
              onClick={() => navigate('/resume-builder')}
              aria-label={`试用主题色 ${c}`}
            >
              <span className="cv-mini-line cv-mini-name" />
              <span className="cv-mini-line" />
              <span className="cv-mini-line short" />
              <span className="cv-mini-line" />
              <span className="cv-mini-line short" />
            </button>
          ))}
        </div>
        <div className="cv-template-names">
          {TEMPLATE_NAMES.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
      </section>

      <section className="cv-final">
        <div className="cv-final-card">
          <h2>简历写得好，面试来得早</h2>
          <p>内容你已经有了，差的只是一套好排版。现在花三分钟，把它变成一份拿得出手的简历。</p>
          <Button type="primary" size="large" className="cv-btn-light" onClick={() => navigate('/resume-builder')}>
            马上开始制作 <ArrowRightOutlined />
          </Button>
        </div>
      </section>

      <footer className="cv-foot">简历工坊 — 结构化编辑 · 模板排版 · 一页合并 · PDF 导出</footer>
    </div>
  );
}
