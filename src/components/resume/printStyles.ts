/* 内嵌的简历打印样式 —— 同步自 ResumeDocument.css / MdText.css / ResumeAvatar.css。
   为什么内嵌：发布构建的样式是外部 CSS 文件，打印弹窗经 collectResumeCss 读页面样式表
   在部分环境拿不到内容（cssRules 访问受限），导致弹窗只剩裸文字。
   这份字符串随打包进 bundle，弹窗永远自带完整简历样式；
   改动上述任一 CSS 文件后，必须同步更新此处。 */
export const RESUME_PRINT_CSS = `
/* ===== ResumeDocument.css ===== */
.resume-sheet {
  --rd-accent: #1d39c4;
  /* 合并一页：由 JS 写入的整体缩放系数（字号 + 间距一起缩），默认 1；
     字号缩小后文字重新换行、行数变少，高度按 ~s² 收缩，保证能排进一页 */
  --fit-s: 1;

  width: 794px;
  min-height: 1123px;
  margin: 0 auto;
  padding: calc(52px * var(--fit-s)) calc(56px * var(--fit-s)) calc(60px * var(--fit-s));
  background: #ffffff;
  color: #26262b;
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', sans-serif;
  font-size: calc(13px * var(--fit-s));
  line-height: 1.6;
  border-radius: 4px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.1);
}

.resume-sheet,
.resume-sheet * {
  box-sizing: border-box;
}

.rd-head {
  display: flex;
  align-items: center;
  gap: calc(20px * var(--fit-s));
  padding-bottom: calc(4px * var(--fit-s));
}

.rd-avatar {
  flex-shrink: 0;
  border-radius: 50%;
}

.hs-square .rd-avatar {
  border-radius: 8px;
}

.sa-right .rd-head {
  flex-direction: row-reverse;
}

.rd-head-info {
  flex: 1;
  min-width: 0;
}

.rd-name {
  margin: 0;
  font-size: 2.154em;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #1c1c22;
}

.rd-intent {
  margin: calc(8px * var(--fit-s)) 0 0;
  font-size: 1.077em;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: var(--rd-accent);
}

.rd-contact {
  margin-top: calc(10px * var(--fit-s));
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: calc(6px * var(--fit-s)) calc(16px * var(--fit-s));
  font-size: 0.962em;
  color: #5c5c66;
}

.rd-contact-item {
  display: inline-flex;
  align-items: center;
  gap: calc(5px * var(--fit-s));
}

.rd-contact-item .anticon {
  color: #9a9aa4;
}

.rd-sec {
  margin-top: calc(20px * var(--fit-s));
}

.rd-sec-title {
  display: flex;
  align-items: center;
  gap: calc(8px * var(--fit-s));
  margin: 0 0 calc(10px * var(--fit-s));
  padding-bottom: calc(6px * var(--fit-s));
  border-bottom: 2px solid var(--rd-accent);
  font-size: 1.154em;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--rd-accent);
}

.rd-sec-title::before {
  content: '';
  width: calc(4px * var(--fit-s));
  height: 1em;
  border-radius: 1px;
  background: var(--rd-accent);
}

.rd-entry + .rd-entry {
  margin-top: calc(14px * var(--fit-s));
}

.rd-entry-head {
  display: flex;
  align-items: baseline;
  gap: calc(10px * var(--fit-s));
}

.rd-entry-main {
  font-weight: 700;
  font-size: 1.038em;
  color: #1c1c22;
}

.rd-entry-sub {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.962em;
  color: #5c5c66;
}

.rd-entry-time {
  margin-left: auto;
  white-space: nowrap;
  font-size: 0.923em;
  color: #8a8a94;
  font-variant-numeric: tabular-nums;
}

.rd-entry-desc {
  margin: calc(4px * var(--fit-s)) 0 0;
  font-size: 0.962em;
}

.rd-entry-desc .rd-md,
.rd-entry-desc .rd-md p {
  color: #5c5c66;
}

.rd-skills {
  display: flex;
  flex-wrap: wrap;
  gap: calc(8px * var(--fit-s));
}

.rd-skill {
  padding: calc(3px * var(--fit-s)) calc(12px * var(--fit-s));
  font-size: 0.923em;
  color: #3a3a42;
  background: #f7f7fa;
  border: 1px solid #e4e4ec;
  border-radius: 3px;
}

.rd-tags {
  display: inline-flex;
  flex-wrap: wrap;
  gap: calc(4px * var(--fit-s));
}

.rd-tag {
  padding: calc(1px * var(--fit-s)) calc(7px * var(--fit-s));
  font-size: 0.846em;
  line-height: 1.5;
  color: var(--rd-accent);
  background: #f5f6fb;
  background: color-mix(in srgb, var(--rd-accent) 8%, #ffffff);
  border: 1px solid #e4e4ec;
  border-radius: 3px;
  white-space: nowrap;
}

@media screen {
  .resume-print-root {
    display: none !important;
  }
}

@media print {
  @page {
    size: A4 portrait;
    margin: 12mm 13mm;
  }

  body > *:not(.resume-print-root) {
    display: none !important;
  }

  .resume-print-root {
    display: block !important;
  }

  .resume-print-root .resume-sheet {
    width: 100% !important;
    min-height: 0 !important;
    margin: 0;
    padding: 0;
    border-radius: 0;
    box-shadow: none;
  }

  .rd-sec,
  .rd-entry {
    break-inside: avoid;
  }
}

/* ---- 排版选项 ---- */

/* 双栏侧边版式 */
.lv-sidebar {
  display: flex;
  align-items: stretch;
  padding: 0;
}

.rd-side {
  width: 246px;
  flex-shrink: 0;
  padding: calc(30px * var(--fit-s)) calc(22px * var(--fit-s)) calc(40px * var(--fit-s));
  background: #f7f8fb;
  background: color-mix(in srgb, var(--rd-accent) 5%, #ffffff);
}

.rd-main {
  flex: 1;
  min-width: 0;
  padding: calc(30px * var(--fit-s)) calc(30px * var(--fit-s)) calc(40px * var(--fit-s));
}

.rd-side-head {
  text-align: center;
  padding-bottom: calc(16px * var(--fit-s));
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.rd-side-head .rd-avatar {
  margin: 0 auto;
}

.rd-side-head .rd-name {
  margin-top: calc(12px * var(--fit-s));
  font-size: 1.538em;
  letter-spacing: 0.08em;
}

.rd-side-head .rd-intent {
  margin-top: calc(6px * var(--fit-s));
  font-size: 0.962em;
}

.rd-side-contact {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: calc(7px * var(--fit-s));
  margin-top: calc(14px * var(--fit-s));
  font-size: 0.923em;
  color: #5c5c66;
}

.rd-side .rd-sec {
  margin-top: calc(18px * var(--fit-s));
}

.rd-side .rd-sec-title {
  font-size: 1em;
  letter-spacing: 0.08em;
}

.rd-main .rd-sec:first-child {
  margin-top: 0;
}

/* 页眉对齐：居中 / 靠右（靠左为默认） */
.lh-center .rd-head-info {
  text-align: center;
}

.lh-center .rd-contact {
  justify-content: center;
}

.lh-right .rd-head-info {
  text-align: right;
}

.lh-right .rd-contact {
  justify-content: flex-end;
}

/* 页眉分割线（默认隐藏，排版面板可开启） */
.lh-line .rd-head {
  padding-bottom: calc(18px * var(--fit-s));
  border-bottom: 2px solid var(--rd-accent);
}

/* 标题样式：色块 */
.lt-bar .rd-sec-title {
  width: fit-content;
  padding: calc(3px * var(--fit-s)) calc(14px * var(--fit-s));
  background: var(--rd-accent);
  color: #ffffff;
  border-bottom: none;
  border-radius: 3px;
  letter-spacing: 0.08em;
}

.lt-bar .rd-sec-title::before {
  display: none;
}

/* 内容密度：紧凑 */
.ld-compact {
  font-size: calc(12.5px * var(--fit-s));
  line-height: 1.5;
}

.ld-compact .rd-sec {
  margin-top: calc(14px * var(--fit-s));
}

.ld-compact .rd-entry + .rd-entry {
  margin-top: calc(10px * var(--fit-s));
}

.ld-compact .rd-name {
  font-size: 2em;
}

.lh-line.ld-compact .rd-head {
  padding-bottom: calc(14px * var(--fit-s));
}

.lv-classic.ld-compact {
  padding: calc(44px * var(--fit-s)) calc(50px * var(--fit-s)) calc(52px * var(--fit-s));
}

/* 内容密度：宽松 */
.ld-relaxed {
  font-size: calc(13.5px * var(--fit-s));
  line-height: 1.75;
}

.ld-relaxed .rd-sec {
  margin-top: calc(26px * var(--fit-s));
}

.ld-relaxed .rd-entry + .rd-entry {
  margin-top: calc(18px * var(--fit-s));
}

.ld-relaxed .rd-name {
  font-size: 2.222em;
}

.lh-line.ld-relaxed .rd-head {
  padding-bottom: calc(22px * var(--fit-s));
}

.ld-relaxed .rd-sec-title {
  margin-bottom: calc(12px * var(--fit-s));
}

.lv-classic.ld-relaxed {
  padding: calc(58px * var(--fit-s)) calc(62px * var(--fit-s)) calc(66px * var(--fit-s));
}

@media print {
  .rd-side {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}

/* ===== MdText.css ===== */
.rd-md {
  font-size: calc(12.5px * var(--fit-s, 1));
  color: #3a3a42;
}

.rd-md p {
  margin: calc(2px * var(--fit-s, 1)) 0;
  line-height: 1.75;
}

.rd-md ul,
.rd-md ol {
  margin: calc(4px * var(--fit-s, 1)) 0;
  padding: 0;
}

.rd-md li {
  margin: calc(2px * var(--fit-s, 1)) 0;
  line-height: 1.7;
}

.rd-md ul {
  list-style: none;
}

.rd-md ul li {
  position: relative;
  padding-left: calc(14px * var(--fit-s, 1));
}

.rd-md ul li::before {
  content: '';
  position: absolute;
  left: calc(2px * var(--fit-s, 1));
  top: 0.7em;
  width: calc(4px * var(--fit-s, 1));
  height: calc(4px * var(--fit-s, 1));
  border-radius: 50%;
  background: var(--rd-accent, #1d39c4);
  opacity: 0.75;
}

.rd-md ol {
  list-style: decimal;
  padding-left: calc(20px * var(--fit-s, 1));
}

.rd-md table {
  width: 100%;
  margin: calc(6px * var(--fit-s, 1)) 0;
  border-collapse: collapse;
  font-size: calc(12px * var(--fit-s, 1));
}

.rd-md th,
.rd-md td {
  border: 1px solid #e2e2ea;
  padding: calc(4px * var(--fit-s, 1)) calc(8px * var(--fit-s, 1));
  text-align: left;
  line-height: 1.5;
}

.rd-md th {
  background: #f6f6fa;
  font-weight: 600;
  color: #1c1c22;
}

.rd-md strong {
  font-weight: 600;
  color: #1c1c22;
}

.rd-md em {
  font-style: italic;
}

.rd-md code {
  padding: 0 calc(4px * var(--fit-s, 1));
  font-family: Menlo, Consolas, 'Courier New', monospace;
  font-size: calc(11.5px * var(--fit-s, 1));
  background: #f4f4f8;
  border: 1px solid #e6e6ee;
  border-radius: 3px;
}

/* ===== ResumeAvatar.css ===== */
.ra-avatar {
  display: inline-block;
  overflow: hidden;
  border-radius: 50%;
  background: #eef0f4;
  flex-shrink: 0;
  vertical-align: middle;
}

.ra-avatar svg,
.ra-avatar img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
`;
