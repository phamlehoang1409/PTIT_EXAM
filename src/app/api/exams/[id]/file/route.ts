import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getExamById } from '@/lib/repository';
import { buildSampleExamPdf } from '@/lib/sample-pdf';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const viewer = await getCurrentUser();
  const exam = await getExamById(id, viewer);
  if (!exam) {
    return NextResponse.json({ error: 'Không tìm thấy đề thi.' }, { status: 404 });
  }

  const { searchParams } = new URL(req.url);
  const isAnswer = searchParams.get('type') === 'answer';
  const asDownload = searchParams.get('download') === '1';

  const pdfBuffer = buildSampleExamPdf({
    title: exam.title,
    subjectCode: exam.subject?.subject_code || 'PTIT',
    subjectName: exam.subject?.name || 'Mon hoc PTIT',
    academicYear: exam.academic_year,
    semester: exam.semester,
    examType: exam.exam_type,
    isAnswer,
  });

  const fileName = `${exam.subject?.subject_code || 'PTIT'}-${exam.academic_year}-${exam.semester}${
    isAnswer ? '-dap-an' : '-de-thi'
  }.pdf`;

  return new NextResponse(new Uint8Array(pdfBuffer), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `${asDownload ? 'attachment' : 'inline'}; filename="${fileName}"`,
      'Cache-Control': 'private, max-age=300',
    },
  });
}
