import type { Language } from '../data/content';

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapLine(text: string, maxChars: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates a clean, valid single-page PDF (A4) Water Career Roadmap in pure browser TypeScript
 * with zero external dependencies.
 */
export function buildRoadmapPdfBlob(lang: Language, recipientName?: string): Blob {
  const isId = lang === 'id';
  const greeting = recipientName?.trim()
    ? isId
      ? `Disiapkan untuk: ${recipientName.trim()}`
      : `Prepared for: ${recipientName.trim()}`
    : isId
      ? 'Panduan Karier Industri Air Indonesia'
      : 'Indonesia Industrial Water Career Guide';

  const sections = isId
    ? [
        {
          heading: '1. Tahap Fondasi (0 - 2 Tahun) | Pahami Proses & Lapangan',
          body: 'Kuasai dasar WTP, WWTP, filtrasi, Reverse Osmosis (RO), dan parameter kualitas air (pH, TDS, TSS, COD, BOD). Cari pengalaman lapangan sebagai Project Engineer, Process Engineer, atau Utility Engineer.',
        },
        {
          heading: '2. Tahap Spesialis (2 - 6 Tahun) | Bangun Keahlian Teknis & Proyek',
          body: 'Perdalam sistem membran (UF, NF, RO, SWRO, MBR), troubleshooting pabrik, serta eksekusi proyek. Mulailah memahami dampak teknis terhadap efisiensi biaya operasi (OPEX) dan CAPEX pelanggan.',
        },
        {
          heading: '3. Tahap Komersial & Solusi (6 - 10 Tahun) | Jembatani Teknik & Bisnis',
          body: 'Kembangkan kemampuan Technical Sales, Commercial Engineering, negosiasi, dan arsitektur solusi. Ambil sertifikasi relevan seperti PMP atau MBA untuk memperkuat kredibilitas manajemen.',
        },
        {
          heading: '4. Tahap Kepemimpinan (10+ Tahun) | Bisnis & Ekosistem Air',
          body: 'Pimpin tim lintas fungsi, kemitraan strategis, dan pertumbuhan bisnis berkelanjutan. Bangun kontribusi ekosistem melalui asosiasi industri (seperti IdWA) dan komunitas profesional (Nusawater).',
        },
        {
          heading: 'Langkah Praktis Minggu Ini',
          body: 'Audit profil LinkedIn Anda dengan kata kunci teknis + dampak bisnis. Pilih 1 jalur utama (Engineering, Project, atau Commercial). Bergabung ke komunitas Nusawater untuk jejaring dan berbagi studi kasus.',
        },
      ]
    : [
        {
          heading: '1. Foundation Stage (0 - 2 Years) | Master Fundamentals & Field Reality',
          body: 'Learn WTP, WWTP, filtration, Reverse Osmosis (RO), and core water quality metrics (pH, TDS, TSS, COD, BOD). Gain hands-on exposure as a Project, Process, or Utility Engineer.',
        },
        {
          heading: '2. Specialist Stage (2 - 6 Years) | Deepen Membrane & Project Depth',
          body: 'Build expertise in UF, NF, RO, SWRO, MBR systems, plant troubleshooting, and execution. Connect engineering choices directly to customer CAPEX and OPEX outcomes.',
        },
        {
          heading: '3. Commercial & Solutions (6 - 10 Years) | Bridge Tech and Business',
          body: 'Develop Technical Sales, Commercial Engineering, negotiation, and solution architecture skills. Consider PMP or MBA credentials to strengthen management readiness.',
        },
        {
          heading: '4. Leadership Stage (10+ Years) | Lead Businesses & Water Ecosystems',
          body: 'Drive cross-functional teams, strategic partnerships, and P&L growth. Contribute to the wider ecosystem through industry associations (such as IdWA) and communities like Nusawater.',
        },
        {
          heading: 'Action Steps This Week',
          body: 'Audit your LinkedIn profile with technical skills + measurable business impact. Pick one primary track (Engineering, Project, or Commercial). Join Nusawater to connect with Indonesian water professionals.',
        },
      ];

  const commands: string[] = [];

  // Header navy band (#0B2545)
  commands.push('0.043 0.145 0.271 rg 0 742 595 100 re f');
  // Teal accent bar (#13A89E)
  commands.push('0.075 0.659 0.620 rg 0 738 595 4 re f');

  // Header text
  commands.push('BT 1 1 1 rg /F2 20 Tf 48 802 Td (WATER CAREER ROADMAP) Tj ET');
  commands.push(
    'BT 0.369 0.918 0.831 rg /F1 11 Tf 48 782 Td (Fatrian Rusydy  |  The Water Career Guy  |  Building Careers and Businesses in Water) Tj ET'
  );
  commands.push(
    `BT 0.85 0.90 0.95 rg /F1 10 Tf 48 762 Td (${escapePdfText(greeting)}) Tj ET`
  );

  // Sub-header intro
  let y = 706;
  const intro = isId
    ? 'Peta jalur pengembangan karier dari engineer lapangan hingga pemimpin bisnis di industri air.'
    : 'A practical career progression map from field engineer to industrial water business leader.';
  commands.push(`BT 0.09 0.17 0.23 rg /F2 11 Tf 48 ${y} Td (${escapePdfText(intro)}) Tj ET`);
  y -= 28;

  for (const sec of sections) {
    // Subtle card separator rule
    commands.push(`0.898 0.918 0.941 RG 0.8 w 48 ${y + 16} m 547 ${y + 16} l S`);
    commands.push(
      `BT 0.043 0.145 0.271 rg /F2 12 Tf 48 ${y} Td (${escapePdfText(sec.heading)}) Tj ET`
    );
    y -= 18;
    const wrapped = wrapLine(sec.body, 86);
    for (const line of wrapped) {
      commands.push(
        `BT 0.22 0.28 0.35 rg /F1 10.2 Tf 48 ${y} Td (${escapePdfText(line)}) Tj ET`
      );
      y -= 15;
    }
    y -= 22;
  }

  // Next steps CTA box
  const boxTop = 148;
  commands.push(`0.961 0.973 0.980 rg 48 ${boxTop - 68} 499 68 re f`);
  commands.push(`0.898 0.918 0.941 RG 1 w 48 ${boxTop - 68} 499 68 re S`);
  const ctaTitle = isId
    ? 'Ingin mempercepat perjalanan karier Anda di industri air?'
    : 'Ready to accelerate your career in the water industry?';
  const ctaBody = isId
    ? 'Pelajari Masterclass, CV & Interview Toolkit, Mentoring, atau Accelerator di fatrianrusydy.id'
    : 'Explore Masterclass, CV & Interview Toolkit, Mentoring, or Accelerator at fatrianrusydy.id';
  const ctaContact = 'WhatsApp: +62 811-9932-859   |   LinkedIn: in/fatrian-rubiansyah-rusydy   |   Nusawater';

  commands.push(
    `BT 0.043 0.145 0.271 rg /F2 11 Tf 64 ${boxTop - 24} Td (${escapePdfText(ctaTitle)}) Tj ET`
  );
  commands.push(
    `BT 0.075 0.478 0.447 rg /F1 9.5 Tf 64 ${boxTop - 40} Td (${escapePdfText(ctaBody)}) Tj ET`
  );
  commands.push(
    `BT 0.39 0.45 0.55 rg /F1 9 Tf 64 ${boxTop - 55} Td (${escapePdfText(ctaContact)}) Tj ET`
  );

  // Footer
  commands.push(
    'BT 0.39 0.45 0.55 rg /F1 8.5 Tf 48 36 Td (Fatrian Rusydy - Developing the people and businesses that will shape the future of water. | fatrianrusydy.id) Tj ET'
  );

  const streamContent = commands.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += `${obj}\n`;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (const offset of offsets) {
    pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function triggerRoadmapPdfDownload(lang: Language, recipientName?: string): void {
  const blob = buildRoadmapPdfBlob(lang, recipientName);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Water-Career-Roadmap-Fatrian-Rusydy.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
