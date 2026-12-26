import React, { useEffect, useRef, useState } from 'react';
import ResumeDocument from './ResumeDocument';
import { DEFAULT_LAYOUT } from './draft';
import type { ResumeLayout } from './draft';
import type { ResumeData } from './types';
import './ResumePreviewPane.css';

const SHEET_WIDTH = 794;
const SHEET_PAGE_HEIGHT = 1123;
const FIT_EPSILON = 1;
const MIN_FIT_S = 0.55;
const FIT_CONVERGE = 0.004;
/* 高度对系数近似 s² 收缩（文字重新换行），开 0.65 次幂走欠缩步长，系数只减不增不震荡 */
const FIT_EXP = 0.65;

interface ResumePreviewPaneProps {
  data: ResumeData;
  accent: string;
  layout?: ResumeLayout;
}

export default function ResumePreviewPane({ data, accent, layout = DEFAULT_LAYOUT }: ResumePreviewPaneProps) {
  const [scale, setScale] = useState(1);
  const [boxHeight, setBoxHeight] = useState(SHEET_PAGE_HEIGHT);
  const wrapRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const sheet = sheetRef.current;
    if (!wrap || !sheet) return;

    const fit = () => {
      const w = wrap.clientWidth;
      const widthScale = w > 0 ? Math.min(1, w / SHEET_WIDTH) : 1;
      sheet.style.setProperty('--fit-s', '1');
      let h = sheet.offsetHeight;
      if (layout.fitOnePage && h > SHEET_PAGE_HEIGHT + FIT_EPSILON) {
        // 合并一页：字号与间距随同一系数整体缩小（类似整页等比缩排），
        // 迭代系数直到内容刚好排进一页；触底 0.55 仍放不下则保持触底值
        let s = 1;
        for (let i = 0; i < 6; i += 1) {
          const next = Math.max(MIN_FIT_S, Math.min(1, s * Math.pow(SHEET_PAGE_HEIGHT / h, FIT_EXP)));
          const converged = Math.abs(next - s) < FIT_CONVERGE;
          s = next;
          sheet.style.setProperty('--fit-s', String(s));
          if (converged) break;
          h = sheet.offsetHeight;
          if (h <= SHEET_PAGE_HEIGHT + FIT_EPSILON) break;
        }
        h = sheet.offsetHeight;
      }
      setScale(widthScale);
      setBoxHeight(h * widthScale);
    };

    fit();
    // 只观察外层容器；sheet 尺寸不再被本组件改写（缩放走 transform），不会触发反馈循环
    const observer = new ResizeObserver(fit);
    observer.observe(wrap);
    return () => observer.disconnect();
  }, [layout, data]);

  return (
    <div className="rpp-wrap" ref={wrapRef}>
      <div className="rpp-fit" style={{ width: SHEET_WIDTH * scale, height: boxHeight }}>
        <div className="rpp-zoom" style={{ transform: `scale(${scale})` }}>
          <ResumeDocument ref={sheetRef} data={data} accent={accent} layout={layout} />
        </div>
      </div>
    </div>
  );
}
