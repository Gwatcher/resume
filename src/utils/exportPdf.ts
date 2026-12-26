import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import type { ResumeData } from '../components/resume/types';
import type { ResumeLayout } from '../components/resume/draft';

interface ExportOptions {
  data: ResumeData;
  accent: string;
  layout: ResumeLayout;
  fitOnePage?: boolean;
}

const HTML2CANVAS_DTS = 'html2canvas';

/**
 * 直接下载 PDF（4 倍高清截图 → jsPDF 分页 → 浏览器下载）：
 * - 「凑成一页」开启且内容略超一页时，整体等比缩小放进一页；
 * - 与打印弹窗互不影响，两者并存。
 */
export async function exportResumePdf({ data, sheetEl, fitOnePage = false }: ExportOptions & { sheetEl?: HTMLElement | null }) {
  if (!sheetEl) {
    alert('没有找到简历内容，请刷新页面后重试。');
    return;
  }

  let canvas: HTMLCanvasElement;
  try {
    canvas = await html2canvas(sheetEl, {
      scale: 4,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
    });
  } catch (err) {
    console.error('html2canvas 截图失败:', err);
    alert(`截图失败：${err instanceof Error ? err.message : String(err)}`);
    return;
  }
  if (!canvas.width || !canvas.height) {
    alert('截图结果为空，请刷新页面后重试。');
    return;
  }
  const imgData = canvas.toDataURL('image/jpeg', 0.95);

  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  const imgH = (canvas.height * pageW) / canvas.width;

  if (fitOnePage && imgH > pageH) {
    const ratio = pageH / imgH;
    const scaledW = pageW * ratio;
    const offsetX = (pageW - scaledW) / 2;
    pdf.addImage(imgData, 'JPEG', offsetX, 0, scaledW, imgH * ratio);
  } else {
    let remaining = imgH;
    let position = 0;
    while (remaining > 0) {
      pdf.addImage(imgData, 'JPEG', 0, position, pageW, imgH);
      remaining -= pageH;
      if (remaining > 0) {
        pdf.addPage();
        position -= pageH;
      }
    }
  }

  const name = (data.basic?.name || '简历').trim() || '简历';
  pdf.save(`${name}-简历${fitOnePage ? '-一页' : ''}.pdf`);
}

void HTML2CANVAS_DTS;
