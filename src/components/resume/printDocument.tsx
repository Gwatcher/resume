import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import ResumeDocument from './ResumeDocument';
import type { ResumeData } from './types';
import type { ResumeLayout } from './draft';
import { FIT_TARGET, MIN_FIT_S, FIT_EXP, measurePrintFitScale } from './fitScale';
import { RESUME_PRINT_CSS } from './printStyles';

// 弹窗样式有两层来源：内嵌的 RESUME_PRINT_CSS（随 bundle 打包，发布环境必定可用——
// 发布构建的样式是外部 CSS 文件，页面样式表的 cssRules 在部分环境读不出，只靠
// collectResumeCss 会让弹窗变成裸文字）+ collectResumeCss 按选择器前缀补充提取
// antd 图标等运行时注入的片段。
// 注：Vite 的 `?raw` 在打包沙箱导出为空，所以内嵌样式用 printStyles.ts 静态字符串维护，
// 改动 ResumeDocument.css / MdText.css / ResumeAvatar.css 后需同步该文件。
const RESUME_CSS_PATTERNS = [
  '.resume-sheet',
  '.resume-print-root',
  '.rd-',
  '.ra-',
  '.anticon',
  '.lv-',
  '.lh-',
  '.lt-',
  '.ld-',
  '.hs-',
  '.sa-',
];

function collectResumeCss(): string {
  const chunks: string[] = [];
  for (const styleSheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = (styleSheet as CSSStyleSheet).cssRules;
    } catch {
      continue;
    }
    for (const rule of Array.from(rules)) {
      const text = rule.cssText;
      if (!text) continue;
      if (text.startsWith('@page') || RESUME_CSS_PATTERNS.some((p) => text.includes(p))) {
        chunks.push(text);
      }
    }
  }
  return chunks.join('\n');
}

function buildResumeHtml(data: ResumeData, accent: string, layout: ResumeLayout): string {
  const holder = document.createElement('div');
  const root = createRoot(holder);
  flushSync(() => {
    root.render(<ResumeDocument data={data} accent={accent} layout={layout} />);
  });
  // 合并一页系数在父页面按打印版心预先量好，直接写进 sheet 内联样式 ——
  // 即使弹窗里的测量脚本被 CSP 拦截没有执行，系数也已经生效
  const fitScale = layout.fitOnePage ? measurePrintFitScale(data, accent, layout) : 1;
  const sheetEl = holder.querySelector('.resume-sheet');
  if (sheetEl instanceof HTMLElement) {
    sheetEl.style.setProperty('--fit-s', String(fitScale));
  }
  const resumeCss = collectResumeCss();
  let sheetHtml = holder.innerHTML;
  root.unmount();
  // 弹窗里组件 CSS 可能晚于首帧布局生效，头像外层 span 若缺 display:inline-block，
  // 内联宽高会被忽略、SVG 按属性 100% 撑满整页；这里把关键盒模型直接写进内联样式兜底。
  sheetHtml = sheetHtml
    .split('<span class="ra-avatar rd-avatar" style="')
    .join('<span class="ra-avatar rd-avatar" style="display:inline-block;overflow:hidden;');

  // ResumeDocument.css 里 `.resume-print-root` 在 screen 媒体下 display:none（供应用内页内打印用），
  // 弹窗是独立文档，这里在其后追加同样式规则把屏幕预览重新显示出来。
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>简历</title>
<style>${RESUME_PRINT_CSS}
${resumeCss}</style>
<style>
html, body { margin: 0; padding: 0; background: #f0f1f5; }
#print-toolbar { position: sticky; top: 0; z-index: 10; display: flex; align-items: center; justify-content: center; gap: 14px; padding: 12px 16px; font: 13px/1.7 -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif; color: #5c5c66; background: #ffffff; border-bottom: 1px solid #e5e5ea; }
#print-toolbar button { padding: 7px 22px; font-family: inherit; font-size: 13px; font-weight: 600; line-height: 1.5; color: #ffffff; background: #1d39c4; border: none; border-radius: 6px; cursor: pointer; }
#print-toolbar button:hover { background: #16309f; }
.resume-print-root .ra-avatar { display: inline-block !important; overflow: hidden !important; }
.resume-print-root .ra-avatar svg, .resume-print-root .ra-avatar img { display: block !important; width: 100% !important; height: 100% !important; object-fit: cover !important; }
@media screen {
  .resume-print-root { display: block !important; }
}
/* 屏幕预览与应用内一致：794px 带页内留白；打印时由 ResumeDocument.css 的 print 规则去掉页内边距 */
.resume-print-root { padding: 20px 16px 40px; }
/* 测量时临时套用打印等效布局（A4 内容宽 794px - 26mm 页边距 ≈ 696px），测完即恢复 */
.fit-measure .resume-print-root { width: 696px; margin: 0 auto; padding: 0; }
.fit-measure .resume-print-root .resume-sheet { width: 100%; min-height: 0; padding: 0; }
@media print {
  html, body { background: #ffffff; }
  #print-toolbar { display: none !important; }
  .resume-print-root { padding: 0; }
  @page { size: A4 portrait; margin: 12mm 13mm; }
}
</style>
</head>
<body>
<div id="print-toolbar">
  <button type="button" onclick="window.print()">打印 / 另存为 PDF</button>
  <span>点击按钮或按 Ctrl/Cmd + P，在打印对话框中选择「另存为 PDF」导出；打印时按 A4 页边距自动留白</span>
</div>
<div class="resume-print-root">${sheetHtml}</div>
<script>
(function () {
  var FIT = ${layout.fitOnePage ? 'true' : 'false'};
  var TARGET = ${FIT_TARGET};
  var MIN_S = ${MIN_FIT_S};
  var CONVERGE = 0.004;
  var EXP = ${FIT_EXP};
  var fired = false;
  function fit() {
    if (!FIT) return;
    var el = document.querySelector('.resume-sheet');
    if (!el) return;
    document.body.className = 'fit-measure';
    var h = el.offsetHeight;
    if (h > TARGET + 1) {
      var s = parseFloat(el.style.getPropertyValue('--fit-s'));
      if (!s || s < 0.05 || s > 1) s = 1;
      for (var i = 0; i < 6; i += 1) {
        var next = Math.max(MIN_S, Math.min(1, s * Math.pow(TARGET / h, EXP)));
        var converged = Math.abs(next - s) < CONVERGE;
        s = next;
        el.style.setProperty('--fit-s', String(s));
        if (converged) break;
        h = el.offsetHeight;
        if (h <= TARGET + 1) break;
      }
    }
    document.body.className = '';
  }
  function go() {
    if (fired) return;
    fired = true;
    setTimeout(function () { window.print(); }, 300);
  }
  fit();
  window.addEventListener('load', function () { fit(); go(); });
  if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
    document.fonts.ready.then(function () { fit(); });
  }
  window.addEventListener('beforeprint', fit);
  if (window.matchMedia) {
    var mql = window.matchMedia('print');
    var onMql = function (m) { if (m.matches) fit(); };
    if (mql.addEventListener) mql.addEventListener('change', onMql);
    else if (mql.addListener) mql.addListener(onMql);
  }
  setTimeout(function () { fit(); go(); }, 900);
})();
</script>
</body>
</html>`;
}

export function printResume(data: ResumeData, accent: string, layout: ResumeLayout): boolean {
  let html: string;
  try {
    html = buildResumeHtml(data, accent, layout);
    if (!html.includes('resume-sheet')) return false;
  } catch {
    return false;
  }
  const win = window.open('', '_blank');
  if (win) {
    try {
      win.document.open();
      win.document.write(html);
      win.document.close();
      return true;
    } catch {
      try {
        win.close();
      } catch {
        /* 忽略关闭失败，走下方降级 */
      }
    }
  }
  try {
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    const fallback = window.open(url, '_blank');
    if (fallback) return true;
  } catch {
    /* Blob 打开也失败时交由调用方的页内打印兜底 */
  }
  return false;
}
