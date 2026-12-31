import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getExamById, incrementExamDownload } from '@/lib/repository';

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const viewer = await getCurrentUser();
  const exam = await getExamById(id, viewer);
  if (!exam) {
    return NextResponse.json({ error: 'Không tìm thấy đề thi.' }, { status: 404 });
  }
  if (exam.approval_status !== 'approved') {
    return NextResponse.json(
      { error: 'Đề thi chưa được kiểm duyệt nên chưa thể tải xuống.' },
      { status: 403 }
    );
  }

  let kind = 'exam';
  try {
    const body = await req.json();
    if (body?.type === 'answer') kind = 'answer';
  } catch {
    // default exam file
  }

  const downloadUrl = kind === 'answer' ? exam.answer_file_url : exam.file_url;
  if (!downloadUrl) {
    return NextResponse.json({ error: 'Đề thi này chưa có file đáp án.' }, { status: 404 });
  }

  const newCount = (await incrementExamDownload(id)) ?? exam.download_count;
  return NextResponse.json({
    download_url: downloadUrl,
    download_count: newCount,
  });
}
