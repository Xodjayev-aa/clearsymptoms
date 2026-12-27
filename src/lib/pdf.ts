import { jsPDF } from 'jspdf';
import type { VisitSummary } from './visitSummary';

/** Generate a clean printable PDF of the Doctor Visit Summary, disclaimer on page 1 + footer. */
export function generateVisitPdf(s: VisitSummary): jsPDF {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const width = doc.internal.pageSize.getWidth();
  const margin = 48;
  const maxW = width - margin * 2;
  let y = 56;

  const ensure = (h: number) => {
    if (y + h > doc.internal.pageSize.getHeight() - 64) {
      doc.addPage();
      y = 56;
      footer();
    }
  };
  const footer = () => {
    doc.setFontSize(7.5);
    doc.setTextColor(110, 110, 110);
    const txt = doc.splitTextToSize(s.disclaimer, maxW);
    doc.text(txt, margin, doc.internal.pageSize.getHeight() - 36);
  };
  const para = (text: string, size = 11, bold = false, color: [number, number, number] = [30, 41, 59], gap = 6) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, maxW);
    ensure(lines.length * (size + 3));
    doc.text(lines, margin, y);
    y += lines.length * (size + 3) + gap;
  };
  const heading = (text: string) => {
    ensure(26);
    y += 6;
    para(text, 12, true, [13, 148, 136], 4);
  };
  const bullet = (text: string) => para(`•  ${text}`, 11, false, [30, 41, 59], 3);

  doc.setFillColor(13, 148, 136);
  doc.rect(0, 0, width, 10, 'F');

  para('ClearSymptom', 22, true, [15, 23, 42], 2);
  para(s.title, 13, true, [13, 148, 136], 8);
  para(`Prepared for: ${s.generatedFor}`, 11);
  para(`Visit date: ${s.date}`, 11, false, [30, 41, 59], 10);

  // Disclaimer box
  doc.setFillColor(255, 241, 242);
  doc.setDrawColor(251, 113, 133);
  const dLines = doc.splitTextToSize(s.disclaimer, maxW - 20);
  const boxH = dLines.length * 13 + 20;
  ensure(boxH + 8);
  doc.roundedRect(margin, y - 14, maxW, boxH, 6, 6, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(159, 18, 57);
  doc.text(dLines, margin + 10, y + 2);
  y += boxH + 14;

  heading('1. What brought me in — my symptoms');
  s.symptoms.forEach(bullet);

  heading('2. Timeline');
  para(`When it started: ${s.onset}`);
  para(`How long it has lasted: ${s.duration}`);

  heading('3. Severity');
  para(`${s.severity} / 10  (1 = barely noticeable, 10 = worst imaginable)`);

  heading('4. Triggers / patterns I noticed');
  if (s.triggers.length) s.triggers.forEach(bullet);
  else para('Not specified');

  heading('5. What helps / what makes it worse');
  para(`Helps: ${s.helps}`);
  para(`Makes it worse: ${s.worsens}`);

  heading('6. Current medications');
  para(s.medications);
  heading('7. Allergies');
  para(s.allergies);
  heading('8. Other health conditions');
  para(s.otherConditions);
  heading('9. Questions I want to ask');
  para(s.questions);

  para('— Thank you for reading. The notes above are my own words to support our conversation. —', 10, false, [100, 116, 139], 10);
  para(s.disclaimer, 9, false, [159, 18, 57], 4);

  footer();
  return doc;
}

export function downloadVisitPdf(s: VisitSummary) {
  const doc = generateVisitPdf(s);
  doc.save('ClearSymptom-Doctor-Visit-Summary.pdf');
}
