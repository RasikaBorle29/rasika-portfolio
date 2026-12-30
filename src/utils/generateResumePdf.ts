import { jsPDF } from 'jspdf';
import {
  ABOUT_PARAGRAPHS,
  CERTIFICATIONS,
  COMFY_PROJECT,
  CREATIVE_INTERESTS,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  PROFILE,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

export function downloadResumePdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const marginX = 18;
  const contentWidth = pageWidth - marginX * 2;
  let y = 18;

  // Color palette matching portfolio
  const navy: [number, number, number] = [21, 32, 54];
  const charcoal: [number, number, number] = [45, 54, 72];
  const muted: [number, number, number] = [86, 96, 116];
  const lavender: [number, number, number] = [108, 99, 181];
  const hairline: [number, number, number] = [220, 213, 200];

  // Subtle top bar accent
  doc.setFillColor(...lavender);
  doc.rect(marginX, 11, 22, 1.2, 'F');

  // Header
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...navy);
  doc.text(PROFILE.fullName, marginX, y + 2);

  y += 8;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...lavender);
  doc.text(PROFILE.roles, marginX, y);

  y += 5.5;
  doc.setFontSize(8.5);
  doc.setTextColor(...muted);
  doc.text(
    `${PROFILE.location}  |  ${PROFILE.email}  |  ${PROFILE.phone}`,
    marginX,
    y
  );

  y += 4.5;
  doc.text(
    `LinkedIn: linkedin.com/in/rasika-borle-567a65455  |  GitHub: github.com/RasikaBorle29/comfy-services`,
    marginX,
    y
  );

  y += 4;
  doc.setDrawColor(...hairline);
  doc.setLineWidth(0.35);
  doc.line(marginX, y, pageWidth - marginX, y);

  const drawSectionHeader = (label: string) => {
    y += 7;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...lavender);
    doc.text(label.toUpperCase(), marginX, y);
    y += 1.8;
    doc.setDrawColor(...hairline);
    doc.setLineWidth(0.25);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 4.8;
  };

  // Profile Summary
  drawSectionHeader('Profile');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...charcoal);
  const summaryLines = doc.splitTextToSize(
    `${ABOUT_PARAGRAPHS[0]} ${ABOUT_PARAGRAPHS[1]} ${ABOUT_PARAGRAPHS[2]}`,
    contentWidth
  );
  doc.text(summaryLines, marginX, y);
  y += summaryLines.length * 4.2;

  // Education
  drawSectionHeader('Education');
  EDUCATION_ITEMS.forEach((edu) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...navy);
    doc.text(edu.degree, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...muted);
    doc.text(edu.period, pageWidth - marginX, y, { align: 'right' });

    y += 4.2;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(...charcoal);
    doc.text(`${edu.institution}  —  ${edu.status}`, marginX, y);
    y += 6;
  });
  y -= 2;

  // Skills
  drawSectionHeader('Skills & Expertise');
  const colGap = 8;
  const colWidth = (contentWidth - colGap) / 2;
  const startSkillsY = y;

  SKILL_CATEGORIES.forEach((cat, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const sx = marginX + col * (colWidth + colGap);
    let sy = startSkillsY + row * 19;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...navy);
    doc.text(cat.title, sx, sy);

    sy += 4.2;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor(...charcoal);
    const wrapped = doc.splitTextToSize(cat.items.join(' · '), colWidth);
    doc.text(wrapped, sx, sy);
  });
  y = startSkillsY + 37;

  // Featured Project
  drawSectionHeader('Featured Project');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.6);
  doc.setTextColor(...navy);
  doc.text(COMFY_PROJECT.title, marginX, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.3);
  doc.setTextColor(...muted);
  doc.text(COMFY_PROJECT.category, pageWidth - marginX, y, { align: 'right' });

  y += 4.3;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...charcoal);
  const projLines = doc.splitTextToSize(COMFY_PROJECT.description, contentWidth);
  doc.text(projLines, marginX, y);
  y += projLines.length * 4 + 1;

  doc.setFontSize(8.4);
  doc.setTextColor(...charcoal);
  doc.text(
    `Focus areas: ${COMFY_PROJECT.highlights.join(' · ')}`,
    marginX,
    y
  );
  y += 4.2;
  doc.setTextColor(...lavender);
  doc.text(`Repository: ${COMFY_PROJECT.github}`, marginX, y);
  y += 3;

  // Experience & Leadership
  drawSectionHeader('Experience & Leadership');
  EXPERIENCE_ITEMS.forEach((exp) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.3);
    doc.setTextColor(...navy);
    doc.text(`${exp.organization} — ${exp.role}`, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.3);
    doc.setTextColor(...muted);
    doc.text(exp.period, pageWidth - marginX, y, { align: 'right' });

    y += 4.2;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.6);
    doc.setTextColor(...charcoal);
    const expLines = doc.splitTextToSize(exp.description, contentWidth);
    doc.text(expLines, marginX, y);
    y += expLines.length * 4 + 2.5;
  });
  y -= 1.5;

  // Certifications
  drawSectionHeader('Certifications');
  CERTIFICATIONS.forEach((cert) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.1);
    doc.setTextColor(...navy);
    doc.text(cert.title, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.3);
    doc.setTextColor(...muted);
    doc.text(cert.date, pageWidth - marginX, y, { align: 'right' });

    y += 4.1;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...charcoal);
    const meta = cert.duration ? `${cert.issuer} · ${cert.duration}` : cert.issuer;
    doc.text(meta, marginX, y);
    y += 5.5;
  });
  y -= 1.5;

  // Beyond the Screen
  drawSectionHeader('Interests & Creative Side');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.7);
  doc.setTextColor(...charcoal);
  doc.text(
    CREATIVE_INTERESTS.map((item) => item.title).join('   ·   '),
    marginX,
    y
  );

  // Quiet footer
  doc.setFontSize(7.8);
  doc.setTextColor(...muted);
  doc.text(
    `${PROFILE.fullName} · Portfolio Resume · Open to internship opportunities`,
    pageWidth / 2,
    286,
    { align: 'center' }
  );

  doc.save('Rasika_Yadav_Borle_Resume.pdf');
}
