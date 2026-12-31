/**
 * Minimal pure-TS PDF 1.4 generator for sample exam previews in demo mode.
 * Avoids binary dependencies while producing a valid PDF viewable in Chrome/Edge/Firefox.
 */
function escapePdfText(input: string): string {
  // Replace Vietnamese diacritics with ASCII fallback for standard Type1 Helvetica font
  const ascii = input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^\x20-\x7E]/g, ' ');
  return ascii.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

export function buildSampleExamPdf(options: {
  title: string;
  subjectCode: string;
  subjectName: string;
  academicYear: string;
  semester: string;
  examType: string;
  isAnswer?: boolean;
}): Buffer {
  const header = options.isAnswer
    ? 'DAP AN VA THANG DIEM THAM KHAO'
    : `DE THI ${options.examType.toUpperCase()} - HOC PHAN ${options.subjectCode}`;

  const lines = [
    'HOC VIEN CONG NGHE BUU CHINH VIEN THONG (PTIT)',
    'PTIT EXAM HUB - TAI LIEU ON TAP SINH VIEN',
    '----------------------------------------------------------------',
    header,
    `Mon hoc: ${options.subjectCode} - ${options.subjectName}`,
    `Tieu de: ${options.title}`,
    `Nam hoc: ${options.academicYear} | Hoc ky: ${options.semester}`,
    'Thoi gian lam bai: 90 phut (khong ke thoi gian phat de)',
    '----------------------------------------------------------------',
    '',
    options.isAnswer ? 'PHAN I. DAP AN GOI Y' : 'CAU 1 (3.0 diem):',
    options.isAnswer
      ? '1. Trinh bay dung dinh nghia va phan tich ro mo hinh (1.5 diem).'
      : 'Trinh bay cac khai niem co ban va kien truc he thong cua hoc phan.',
    options.isAnswer
      ? '2. So sanh uu/nhuoc diem it nhat 3 tieu chi cu the (1.5 diem).'
      : 'Phan tich uu diem, nhuoc diem va vi du thuc tien ap dung.',
    '',
    options.isAnswer ? 'PHAN II. LOI GIAI CHI TIET' : 'CAU 2 (4.0 diem):',
    options.isAnswer
      ? 'Ve so do dung ky hieu, co mo ta luong du lieu va rang buoc (2.0 diem).'
      : 'Cho bai toan thuc te lien quan den noi dung trong tam cua mon hoc.',
    options.isAnswer
      ? 'Cai dat/chung minh chinh xac, danh gia do phuc tap O(n log n) (2.0 diem).'
      : 'Hay thiet ke mo hinh, giai thuat hoac bieu do phu hop va giai thich.',
    '',
    options.isAnswer ? 'PHAN III. LUU Y CHAM DIEM' : 'CAU 3 (3.0 diem):',
    options.isAnswer
      ? 'Bai lam sang tao, dung ban chat duoc xem xet cho diem toi da.'
      : 'Van dung kien thuc tong hop de giai quyet tinh huong mo rong.',
    '',
    '----------------------------------------------------------------',
    'Ghi chu: Day la file PDF mau phuc vu xem truoc tren PTIT Exam Hub.',
    'Khi ket noi Supabase Storage, he thong se hien thi file goc do SV/Admin tai len.',
  ];

  const streamOps: string[] = [
    'BT',
    '/F1 12 Tf',
    '50 780 Td',
    '16 TL',
  ];

  lines.forEach((line, idx) => {
    const escaped = escapePdfText(line);
    if (idx === 0) {
      streamOps.push('/F1 14 Tf');
      streamOps.push(`(${escaped}) Tj`);
      streamOps.push('T*');
      streamOps.push('/F1 11 Tf');
    } else if (idx === 3) {
      streamOps.push('/F1 13 Tf');
      streamOps.push(`(${escaped}) Tj`);
      streamOps.push('T*');
      streamOps.push('/F1 11 Tf');
    } else {
      streamOps.push(`(${escaped}) Tj`);
      streamOps.push('T*');
    }
  });
  streamOps.push('ET');

  const contentStream = streamOps.join('\n');
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${Buffer.byteLength(contentStream, 'utf8')} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }
  const xrefPos = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;

  return Buffer.from(pdf, 'utf8');
}
