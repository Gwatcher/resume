import React, { useEffect, useRef } from 'react';
import ResumeDocument from './ResumeDocument';
import { measurePrintFitScale } from './fitScale';
import type { ResumeData } from './types';
import type { ResumeLayout } from './draft';

interface InPagePrintDocProps {
  data: ResumeData;
  accent: string;
  layout: ResumeLayout;
}

/* 弹窗被拦截时的页内打印兜底：挂载与打印前各量一次合并一页系数，写进 sheet 内联样式，
   保证 Ctrl/Cmd+P 的页内打印也只出一张 A4 */
export default function InPagePrintDoc({ data, accent, layout }: InPagePrintDocProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const applyFit = () => {
      const sheet = root.querySelector('.resume-sheet');
      if (!(sheet instanceof HTMLElement)) return;
      const s = layout.fitOnePage ? measurePrintFitScale(data, accent, layout) : 1;
      sheet.style.setProperty('--fit-s', String(s));
    };
    applyFit();
    window.addEventListener('beforeprint', applyFit);
    return () => window.removeEventListener('beforeprint', applyFit);
  }, [data, accent, layout]);

  return (
    <div className="resume-print-root" ref={rootRef}>
      <ResumeDocument data={data} accent={accent} layout={layout} />
    </div>
  );
}
