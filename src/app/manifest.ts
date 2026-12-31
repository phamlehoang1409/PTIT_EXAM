import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'PTIT Exam Hub — Kho Đề thi & Ôn tập PTIT',
    short_name: 'PTIT Exam',
    description:
      'Nền tảng tổng hợp đề thi, đề cương, thi thử trắc nghiệm, luyện code AC/WA và tính GPA dành cho sinh viên PTIT.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#C8102E',
    icons: [
      {
        src: '/ptit-logo.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/ptit-logo.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
