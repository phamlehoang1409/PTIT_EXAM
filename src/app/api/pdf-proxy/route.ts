import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit } from '@/lib/rate-limit';

const ALLOWED_RAW_PREFIXES = [
  'https://raw.githubusercontent.com/khoivux/DocsPTIT/',
  'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/',
  'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/',
  'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/',
  'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/',
  'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/',
] as const;

export async function GET(req: NextRequest) {
  const rateErr = checkRateLimit(req, 'pdf-proxy', 60, 60_000);
  if (rateErr) return rateErr;

  const { searchParams } = new URL(req.url);
  const targetUrl = searchParams.get('url') || '';
  const asDownload = searchParams.get('download') === '1';

  const isAllowed = ALLOWED_RAW_PREFIXES.some((prefix) => targetUrl.startsWith(prefix));
  if (!isAllowed || !targetUrl.toLowerCase().endsWith('.pdf')) {
    return NextResponse.json(
      { error: 'Nguồn PDF không nằm trong danh sách cho phép.' },
      { status: 403 }
    );
  }

  try {
    const upstream = await fetch(targetUrl, {
      headers: { 'User-Agent': 'PTIT-Exam-Hub-PDF-Viewer' },
      next: { revalidate: 86400 },
    });

    if (!upstream.ok || !upstream.body) {
      return NextResponse.json(
        { error: `Không thể tải file PDF từ nguồn gốc (HTTP ${upstream.status}).` },
        { status: upstream.status === 404 ? 404 : 502 }
      );
    }

    const rawName = decodeURIComponent(targetUrl.split('/').pop() || 'ptit-exam.pdf').replace(
      /["\r\n]/g,
      '_'
    );
    const encodedName = encodeURIComponent(rawName);

    return new NextResponse(upstream.body, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': asDownload
          ? `attachment; filename="ptit-exam.pdf"; filename*=UTF-8''${encodedName}`
          : 'inline',
        'Cache-Control': 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'Lỗi kết nối khi tải file PDF từ GitHub.' },
      { status: 502 }
    );
  }
}
