/** @vitest-environment node */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { resetDemoDb } from '@/lib/demo-store';
import { SESSION_COOKIE_NAME } from '@/lib/constants';
import { signSessionToken } from '@/lib/security';

let currentMockCookie: string | undefined;

vi.mock('next/headers', () => ({
  cookies: async () => ({
    get: (name: string) => (name === SESSION_COOKIE_NAME && currentMockCookie ? { name, value: currentMockCookie } : undefined),
    getAll: () => (currentMockCookie ? [{ name: SESSION_COOKIE_NAME, value: currentMockCookie }] : []),
    set: vi.fn(),
  }),
}));

import { POST as registerPost } from '@/app/api/auth/register/route';
import { POST as loginPost } from '@/app/api/auth/login/route';
import { GET as statsGet } from '@/app/api/stats/route';
import { GET as usersGet } from '@/app/api/users/route';
import { POST as subjectsPost } from '@/app/api/subjects/route';
import { GET as examsGet, POST as examsPost } from '@/app/api/exams/route';
import { PATCH as examApprovePatch } from '@/app/api/exams/[id]/approve/route';
import { POST as uploadPost } from '@/app/api/exams/upload/route';

const ADMIN_ID = '99999999-9999-4999-8999-999999999901';
const STUDENT_ID = '99999999-9999-4999-8999-999999999902';
const INT1340_ID = '22222222-2222-4222-8222-222222222201';
const CNTT_ID = '11111111-1111-4111-8111-111111111101';

function setSessionAs(role: 'admin' | 'student' | 'guest') {
  if (role === 'guest') {
    currentMockCookie = undefined;
    return;
  }
  currentMockCookie = signSessionToken({
    userId: role === 'admin' ? ADMIN_ID : STUDENT_ID,
    email: role === 'admin' ? 'admin@ptit.edu.vn' : 'anhth.b22cn045@stu.ptit.edu.vn',
    role,
  });
}

describe('Integration Tests — API Auth, RBAC, Upload, Duyệt đề & Search', () => {
  beforeEach(() => {
    resetDemoDb();
    setSessionAs('guest');
  });

  it('chặn đăng ký và đăng nhập bằng email không thuộc @stu.ptit.edu.vn / @ptit.edu.vn', async () => {
    const regReq = new NextRequest('http://localhost:3000/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        full_name: 'Người ngoài',
        email: 'user@gmail.com',
        password: 'Password@123',
      }),
      headers: { 'Content-Type': 'application/json' },
    });
    const regRes = await registerPost(regReq);
    expect(regRes.status).toBe(400);

    const loginReq = new NextRequest('http://localhost:3000/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email: 'user@yahoo.com',
        password: 'Password@123',
      }),
      headers: { 'Content-Type': 'application/json' },
    });
    const loginRes = await loginPost(loginReq);
    expect(loginRes.status).toBe(400);
  });

  it('chặn student truy cập các route/API quản trị (trả về 403 Forbidden)', async () => {
    setSessionAs('student');

    expect((await statsGet()).status).toBe(403);
    expect((await usersGet(new NextRequest('http://localhost:3000/api/users'))).status).toBe(403);

    const createSubjReq = new NextRequest('http://localhost:3000/api/subjects', {
      method: 'POST',
      body: JSON.stringify({
        subject_code: 'INT1999',
        name: 'Môn thử nghiệm',
        faculty_id: CNTT_ID,
        credits: 3,
      }),
      headers: { 'Content-Type': 'application/json' },
    });
    expect((await subjectsPost(createSubjReq)).status).toBe(403);

    const approveReq = new NextRequest(
      'http://localhost:3000/api/exams/33333333-3333-4333-8333-333333333311/approve',
      {
        method: 'PATCH',
        body: JSON.stringify({ approval_status: 'approved' }),
        headers: { 'Content-Type': 'application/json' },
      }
    );
    expect(
      (
        await examApprovePatch(approveReq, {
          params: Promise.resolve({ id: '33333333-3333-4333-8333-333333333311' }),
        })
      ).status
    ).toBe(403);
  });

  it('upload file đề thi, lưu metadata khớp subject_id, chờ duyệt và hiển thị sau khi admin duyệt', async () => {
    // 1. Student uploads PDF file
    setSessionAs('student');
    const fd = new FormData();
    const pdfBlob = new File(['%PDF-1.4 sample'], 'INT1340-2025-HK1.pdf', {
      type: 'application/pdf',
    });
    fd.append('file', pdfBlob);
    fd.append('kind', 'exam');

    const uploadReq = new NextRequest('http://localhost:3000/api/exams/upload', {
      method: 'POST',
      body: fd,
    });
    const uploadRes = await uploadPost(uploadReq);
    expect(uploadRes.status).toBe(201);
    const uploadJson = await uploadRes.json();
    expect(uploadJson.file_url).toMatch(/^\/api\/uploads\//);

    // 2. Student submits exam metadata (even if trying to spoof auto_approve=true, must be pending!)
    const createReq = new NextRequest('http://localhost:3000/api/exams', {
      method: 'POST',
      body: JSON.stringify({
        title: 'Đề thi Cuối kỳ INT1340 Kiểm thử tích hợp',
        subject_id: INT1340_ID,
        academic_year: '2025-2026',
        semester: 'HK1',
        exam_type: 'Cuối kỳ',
        file_url: uploadJson.file_url,
        storage_provider: 'supabase',
        auto_approve: true,
      }),
      headers: { 'Content-Type': 'application/json' },
    });
    const createRes = await examsPost(createReq);
    expect(createRes.status).toBe(201);
    const createdJson = await createRes.json();
    const createdId = createdJson.data.id as string;
    expect(createdJson.data.approval_status).toBe('pending');
    expect(createdJson.data.subject_id).toBe(INT1340_ID);

    // 3. Before approval: guest does NOT see this exam in public search
    setSessionAs('guest');
    const beforeList = await (
      await examsGet(
        new NextRequest('http://localhost:3000/api/exams?q=Kiem%20thu%20tich%20hop')
      )
    ).json();
    expect(beforeList.data.some((e: { id: string }) => e.id === createdId)).toBe(false);

    // 4. Admin approves exam
    setSessionAs('admin');
    const approveReq = new NextRequest(`http://localhost:3000/api/exams/${createdId}/approve`, {
      method: 'PATCH',
      body: JSON.stringify({ approval_status: 'approved' }),
      headers: { 'Content-Type': 'application/json' },
    });
    const approveRes = await examApprovePatch(approveReq, {
      params: Promise.resolve({ id: createdId }),
    });
    expect(approveRes.status).toBe(200);

    // 5. After approval: public search by INT1340 shows the newly approved exam!
    setSessionAs('guest');
    const afterList = await (
      await examsGet(new NextRequest('http://localhost:3000/api/exams?subject_code=INT1340'))
    ).json();
    expect(afterList.data.some((e: { id: string }) => e.id === createdId)).toBe(true);
  });

  it('tìm kiếm và lọc đề thi theo mã môn trả về kết quả chính xác', async () => {
    const res = await examsGet(new NextRequest('http://localhost:3000/api/exams?subject_code=BAS1150'));
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.data.length).toBeGreaterThanOrEqual(1);
    expect(
      json.data.every((e: { subject: { subject_code: string } }) => e.subject.subject_code === 'BAS1150')
    ).toBe(true);
  });

  it('admin truy cập được /api/stats và nhận đủ số liệu tổng quan', async () => {
    setSessionAs('admin');
    const res = await statsGet();
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.data.totalFaculties).toBeGreaterThanOrEqual(5);
    expect(json.data.totalSubjects).toBeGreaterThanOrEqual(10);
    expect(json.data.approvedExams).toBeGreaterThanOrEqual(1);
  });
});
