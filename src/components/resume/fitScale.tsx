import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import ResumeDocument from './ResumeDocument';
import type { ResumeData } from './types';
import type { ResumeLayout } from './draft';

/* A4 打印版心：页宽 210mm - 左右页边距 26mm ≈ 696px；页高 297mm - 上下页边距 24mm ≈ 1032px */
export const PRINT_CONTENT_WIDTH = 696;
export const PRINT_PAGE_HEIGHT = 1032;
/* 目标高度留 18px 余量：吸收亚像素舍入与 break-inside 分页推挤，避免"刚好贴线"时溢出到第二页 */
export const FIT_BUFFER = 18;
export const FIT_TARGET = PRINT_PAGE_HEIGHT - FIT_BUFFER;
export const MIN_FIT_S = 0.5;
export const FIT_EXP = 0.65;

const EPSILON = 1;
const CONVERGE = 0.004;

/**
 * 在打印等效版心（696px 宽、无页内边距）中量出「合并一页」整体缩放系数。
 * 弹窗打印与页内打印兜底共用，保证导出与所见一致。
 */
export function measurePrintFitScale(data: ResumeData, accent: string, layout: ResumeLayout): number {
  const holder = document.createElement('div');
  holder.setAttribute(
    'style',
    `position:fixed;left:-10000px;top:0;width:${PRINT_CONTENT_WIDTH}px;visibility:hidden;`
  );
  document.body.appendChild(holder);
  const root = createRoot(holder);
  try {
    flushSync(() => {
      root.render(<ResumeDocument data={data} accent={accent} layout={layout} />);
    });
    const sheet = holder.querySelector('.resume-sheet');
    if (!(sheet instanceof HTMLElement)) return 1;
    sheet.style.width = '100%';
    sheet.style.minHeight = '0';
    sheet.style.padding = '0';
    sheet.style.setProperty('--fit-s', '1');
    let h = sheet.offsetHeight;
    if (h <= FIT_TARGET + EPSILON) return 1;
    let s = 1;
    for (let i = 0; i < 6; i += 1) {
      const next = Math.max(MIN_FIT_S, Math.min(1, s * Math.pow(FIT_TARGET / h, FIT_EXP)));
      const converged = Math.abs(next - s) < CONVERGE;
      s = next;
      sheet.style.setProperty('--fit-s', String(s));
      if (converged) break;
      h = sheet.offsetHeight;
      if (h <= FIT_TARGET + EPSILON) break;
    }
    return s;
  } catch {
    return 1;
  } finally {
    root.unmount();
    holder.remove();
  }
}
