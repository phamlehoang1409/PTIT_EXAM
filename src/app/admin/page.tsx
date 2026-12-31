'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  DatabaseZap,
  Eye,
  Lock,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Unlock,
  Users,
  X,
  FileCheck2,
  Download,
} from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import { PdfViewer } from '@/components/PdfViewer';
import { APPROVAL_STATUS_LABELS, EXAM_TYPES, SEMESTERS } from '@/lib/constants';
import type {
  AutoIndexCandidate,
  DashboardStats,
  ExamWithDetails,
  Faculty,
  SubjectWithFaculty,
  UserWithFaculty,
} from '@/types/database';

type AdminTab = 'overview' | 'exams' | 'subjects' | 'users' | 'auto-index';

export default function AdminDashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const [tab, setTab] = useState<AdminTab>('overview');
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [exams, setExams] = useState<ExamWithDetails[]>([]);
  const [examFilterStatus, setExamFilterStatus] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [previewExam, setPreviewExam] = useState<ExamWithDetails | null>(null);

  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [subjects, setSubjects] = useState<SubjectWithFaculty[]>([]);
  const [newFaculty, setNewFaculty] = useState({ code: '', name: '' });
  const [newSubject, setNewSubject] = useState({
    subject_code: '',
    name: '',
    faculty_id: '',
    credits: 3,
  });

  const [usersList, setUsersList] = useState<UserWithFaculty[]>([]);

  // Auto-Indexer state
  const [sourceUrl, setSourceUrl] = useState('');
  const [scanning, setScanning] = useState(false);
  const [candidates, setCandidates] = useState<Array<AutoIndexCandidate & { selected: boolean }>>([]);
  const [importing, setImporting] = useState(false);

  const showNotice = (type: 'success' | 'error', text: string) => {
    setNotice({ type, text });
    setTimeout(() => setNotice(null), 5000);
  };

  const loadAll = useCallback(async () => {
    if (user?.role !== 'admin') return;
    const [statsRes, facRes, subjRes, usersRes] = await Promise.all([
      fetch('/api/stats', { cache: 'no-store' }),
      fetch('/api/faculties', { cache: 'no-store' }),
      fetch('/api/subjects', { cache: 'no-store' }),
      fetch('/api/users', { cache: 'no-store' }),
    ]);
    if (statsRes.ok) setStats((await statsRes.json()).data);
    if (facRes.ok) setFaculties((await facRes.json()).data ?? []);
    if (subjRes.ok) setSubjects((await subjRes.json()).data ?? []);
    if (usersRes.ok) setUsersList((await usersRes.json()).data ?? []);
  }, [user]);

  const loadExams = useCallback(async () => {
    if (user?.role !== 'admin') return;
    const res = await fetch(`/api/exams?approval_status=${examFilterStatus}&limit=50`, {
      cache: 'no-store',
    });
    if (res.ok) setExams((await res.json()).data ?? []);
  }, [user, examFilterStatus]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab') as AdminTab | null;
    const srcParam = params.get('source');
    if (tabParam && ['overview', 'exams', 'subjects', 'users', 'auto-index'].includes(tabParam)) {
      setTab(tabParam);
    }
    if (srcParam) {
      setSourceUrl(srcParam);
    }
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  useEffect(() => {
    void loadExams();
  }, [loadExams]);

  if (authLoading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 text-center" style={{ color: 'var(--color-text-muted)' }}>
        Đang kiểm tra quyền truy cập Quản trị viên...
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="ptit-card rounded-2xl p-10">
          <ShieldAlert className="mx-auto mb-3 h-12 w-12" style={{ color: 'var(--color-primary)' }} />
          <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
            403 — Không có quyền truy cập
          </h1>
          <p className="mt-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            Khu vực này chỉ dành cho Quản trị viên (Admin) của PTIT Exam Hub.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/" className="ptit-btn-secondary px-5 py-2 text-sm">
              Về trang chủ
            </Link>
            {!user && (
              <Link href="/login" className="ptit-btn-primary px-5 py-2 text-sm">
                Đăng nhập Admin
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  const handleExamApproval = async (examId: string, status: 'approved' | 'rejected') => {
    const res = await fetch(`/api/exams/${examId}/approve`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ approval_status: status }),
    });
    const json = await res.json();
    if (!res.ok) {
      showNotice('error', json.error || 'Không thể cập nhật trạng thái đề thi.');
      return;
    }
    showNotice('success', json.message);
    void loadExams();
    void loadAll();
  };

  const handleDeleteExam = async (examId: string) => {
    if (!confirm('Bạn chắc chắn muốn xóa đề thi này?')) return;
    const res = await fetch(`/api/exams/${examId}`, { method: 'DELETE' });
    if (res.ok) {
      showNotice('success', 'Đã xóa đề thi khỏi hệ thống.');
      void loadExams();
      void loadAll();
    }
  };

  const handleCreateFaculty = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/faculties', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newFaculty),
    });
    const json = await res.json();
    if (!res.ok) {
      showNotice('error', json.error || 'Không thể tạo khoa.');
      return;
    }
    showNotice('success', `Đã thêm khoa ${json.data.code}.`);
    setNewFaculty({ code: '', name: '' });
    void loadAll();
  };

  const handleCreateSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/subjects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newSubject),
    });
    const json = await res.json();
    if (!res.ok) {
      showNotice('error', json.error || 'Không thể thêm môn học.');
      return;
    }
    showNotice('success', `Đã thêm môn học ${json.data.subject_code}.`);
    setNewSubject({ subject_code: '', name: '', faculty_id: '', credits: 3 });
    void loadAll();
  };

  const handleDeleteSubject = async (subjectId: string) => {
    if (!confirm('Xóa môn học có thể xóa kèm đề thi liên quan. Bạn vẫn muốn tiếp tục?')) return;
    const res = await fetch(`/api/subjects/${subjectId}`, { method: 'DELETE' });
    if (res.ok) {
      showNotice('success', 'Đã xóa môn học.');
      void loadAll();
    }
  };

  const handleUpdateUser = async (
    targetId: string,
    payload: { role?: 'admin' | 'student'; status?: 'active' | 'locked' }
  ) => {
    const res = await fetch(`/api/users/${targetId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) {
      showNotice('error', json.error || 'Không thể cập nhật tài khoản.');
      return;
    }
    showNotice('success', `Đã cập nhật tài khoản ${json.data.email}.`);
    void loadAll();
  };

  const handleScanSource = async (e: React.FormEvent) => {
    e.preventDefault();
    setScanning(true);
    setCandidates([]);
    try {
      const res = await fetch('/api/exams/auto-index', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ source_url: sourceUrl.trim(), action: 'scan' }),
      });
      const json = await res.json();
      if (!res.ok) {
        showNotice('error', json.error || 'Quét nguồn thất bại.');
        return;
      }
      const list = ((json.data?.candidates ?? []) as AutoIndexCandidate[]).map((c) => ({
        ...c,
        selected: Boolean(c.matched_subject_id),
      }));
      setCandidates(list);
      showNotice('success', json.data?.warning || json.message);
    } finally {
      setScanning(false);
    }
  };

  const handleImportCandidates = async () => {
    const selected = candidates.filter((c) => c.selected && c.matched_subject_id);
    if (selected.length === 0) {
      showNotice('error', 'Vui lòng chọn ít nhất một đề thi đã ánh xạ môn học.');
      return;
    }
    setImporting(true);
    try {
      const res = await fetch('/api/exams/auto-index', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source_url: sourceUrl.trim(),
          action: 'import',
          selected_items: selected.map((c) => ({
            title: c.title,
            subject_id: c.matched_subject_id,
            academic_year: c.academic_year,
            semester: c.semester,
            exam_type: c.exam_type,
            file_url: c.file_url,
            storage_provider: c.storage_provider === 'gdrive' ? 'gdrive' : 'github',
          })),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        showNotice('error', json.error || 'Đồng bộ thất bại.');
        return;
      }
      showNotice('success', json.message);
      setCandidates([]);
      void loadAll();
      void loadExams();
    } finally {
      setImporting(false);
    }
  };

  const tabs: Array<{ id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'overview', label: 'Tổng quan', icon: BarChart3 },
    { id: 'exams', label: `Duyệt đề (${stats?.pendingExams ?? 0})`, icon: FileCheck2 },
    { id: 'subjects', label: 'Môn học & Khoa', icon: BookOpen },
    { id: 'users', label: 'Người dùng', icon: Users },
    { id: 'auto-index', label: 'Auto-Indexer', icon: DatabaseZap },
  ];

  const maxFacultyCount = Math.max(
    1,
    ...(stats?.examsByFaculty.map((f) => f.count) ?? [1])
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div
            className="mb-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
            style={{ color: 'var(--color-primary)' }}
          >
            <ShieldCheck className="h-4 w-4" />
            Bảng điều khiển Quản trị viên
          </div>
          <h1 className="text-3xl font-bold" style={{ color: 'var(--color-text)' }}>
            Quản trị PTIT Exam Hub
          </h1>
        </div>
        <Link href="/contribute" className="ptit-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-sm">
          <Plus className="h-4 w-4" />
          Đăng đề thi mới
        </Link>
      </div>

      {notice && (
        <div
          className={`mb-5 rounded-xl border px-4 py-3 text-sm font-semibold ${
            notice.type === 'success' ? 'badge-approved' : 'badge-rejected'
          }`}
        >
          {notice.text}
        </div>
      )}

      {/* Tabs */}
      <div
        className="mb-6 flex gap-2 overflow-x-auto border-b pb-2"
        style={{ borderColor: 'var(--color-border)' }}
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-colors"
            style={{
              backgroundColor: tab === t.id ? 'var(--color-primary)' : 'var(--color-surface)',
              color: tab === t.id ? '#FFFFFF' : 'var(--color-text-secondary)',
              border: `1px solid ${
                tab === t.id ? 'var(--color-primary)' : 'var(--color-border)'
              }`,
            }}
          >
            <t.icon className="h-4 w-4" />
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB: OVERVIEW */}
      {tab === 'overview' && stats && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { label: 'Tổng đề thi', value: stats.totalExams, sub: `${stats.approvedExams} đã duyệt`, icon: FileCheck2 },
              { label: 'Chờ kiểm duyệt', value: stats.pendingExams, sub: `${stats.rejectedExams} từ chối`, icon: ShieldAlert },
              { label: 'Môn học / Khoa', value: `${stats.totalSubjects} / ${stats.totalFaculties}`, sub: 'Dữ liệu chuẩn hóa', icon: BookOpen },
              { label: 'Tổng lượt tải', value: stats.totalDownloads, sub: `${stats.totalUsers} tài khoản PTIT`, icon: Download },
            ].map((kpi) => (
              <div key={kpi.label} className="ptit-card rounded-xl p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase" style={{ color: 'var(--color-text-muted)' }}>
                    {kpi.label}
                  </span>
                  <kpi.icon className="h-5 w-5" style={{ color: 'var(--color-primary)' }} />
                </div>
                <div className="mt-2 text-3xl font-bold" style={{ color: 'var(--color-text)' }}>
                  {typeof kpi.value === 'number' ? kpi.value.toLocaleString('vi-VN') : kpi.value}
                </div>
                <div className="mt-1 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                  {kpi.sub}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Bar chart by faculty */}
            <div className="ptit-card rounded-xl p-5">
              <h2 className="mb-4 text-lg font-bold" style={{ color: 'var(--color-text)' }}>
                Phân bổ đề thi đã duyệt theo Khoa
              </h2>
              <div className="space-y-3">
                {stats.examsByFaculty.map((row) => (
                  <div key={row.faculty_code}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span className="font-bold" style={{ color: 'var(--color-text)' }}>
                        {row.faculty_code} — {row.faculty_name}
                      </span>
                      <span style={{ color: 'var(--color-text-muted)' }}>
                        {row.count} đề ({row.downloads} tải)
                      </span>
                    </div>
                    <div
                      className="h-2.5 w-full overflow-hidden rounded-full"
                      style={{ backgroundColor: 'var(--color-surface-muted)' }}
                    >
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${Math.max(4, (row.count / maxFacultyCount) * 100)}%`,
                          backgroundColor: 'var(--color-primary)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top subjects */}
            <div className="ptit-card rounded-xl p-5">
              <h2 className="mb-4 text-lg font-bold" style={{ color: 'var(--color-text)' }}>
                Top môn học có lượt tải cao nhất
              </h2>
              <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
                {stats.topSubjects.map((s) => (
                  <div
                    key={s.subject_code}
                    className="flex items-center justify-between py-2.5 text-sm"
                    style={{ borderColor: 'var(--color-border)' }}
                  >
                    <div>
                      <span
                        className="mr-2 rounded px-1.5 py-0.5 text-xs font-bold"
                        style={{ backgroundColor: 'var(--color-primary-soft)', color: 'var(--color-primary)' }}
                      >
                        {s.subject_code}
                      </span>
                      <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                        {s.name}
                      </span>
                    </div>
                    <span className="shrink-0 font-bold" style={{ color: 'var(--color-primary)' }}>
                      {s.download_count.toLocaleString('vi-VN')} tải
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB: EXAMS MODERATION */}
      {tab === 'exams' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['pending', 'approved', 'rejected', 'all'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setExamFilterStatus(status)}
                className="rounded-full border px-3.5 py-1.5 text-xs font-bold"
                style={{
                  backgroundColor:
                    examFilterStatus === status ? 'var(--color-primary-soft)' : 'var(--color-surface)',
                  borderColor:
                    examFilterStatus === status ? 'var(--color-primary)' : 'var(--color-border-strong)',
                  color: examFilterStatus === status ? 'var(--color-primary)' : 'var(--color-text)',
                }}
              >
                {status === 'all' ? 'Tất cả' : APPROVAL_STATUS_LABELS[status]}
              </button>
            ))}
          </div>

          <div className="ptit-card overflow-hidden rounded-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead
                  className="border-b text-xs font-bold uppercase"
                  style={{
                    backgroundColor: 'var(--color-surface-muted)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  <tr>
                    <th className="px-4 py-3">Mã môn</th>
                    <th className="px-4 py-3">Tiêu đề đề thi</th>
                    <th className="px-4 py-3">Kỳ / Loại</th>
                    <th className="px-4 py-3">Người gửi</th>
                    <th className="px-4 py-3">Trạng thái</th>
                    <th className="px-4 py-3 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
                  {exams.map((ex) => (
                    <tr key={ex.id} style={{ borderColor: 'var(--color-border)' }}>
                      <td className="px-4 py-3 font-bold" style={{ color: 'var(--color-primary)' }}>
                        {ex.subject?.subject_code}
                      </td>
                      <td className="px-4 py-3 font-semibold" style={{ color: 'var(--color-text)' }}>
                        {ex.title}
                      </td>
                      <td className="px-4 py-3 text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                        {ex.academic_year} • {ex.semester} • {ex.exam_type}
                      </td>
                      <td className="px-4 py-3 text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                        {ex.uploader?.full_name || 'N/A'}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded px-2 py-0.5 text-xs font-bold ${
                            ex.approval_status === 'approved'
                              ? 'badge-approved'
                              : ex.approval_status === 'pending'
                              ? 'badge-pending'
                              : 'badge-rejected'
                          }`}
                        >
                          {APPROVAL_STATUS_LABELS[ex.approval_status]}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setPreviewExam(ex)}
                            title="Xem trước PDF"
                            className="ptit-btn-secondary p-1.5"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </button>
                          {ex.approval_status !== 'approved' && (
                            <button
                              type="button"
                              onClick={() => void handleExamApproval(ex.id, 'approved')}
                              title="Duyệt đề"
                              className="badge-approved rounded p-1.5"
                            >
                              <Check className="h-3.5 w-3.5" />
                            </button>
                          )}
                          {ex.approval_status !== 'rejected' && (
                            <button
                              type="button"
                              onClick={() => void handleExamApproval(ex.id, 'rejected')}
                              title="Từ chối"
                              className="badge-pending rounded p-1.5"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => void handleDeleteExam(ex.id)}
                            title="Xóa đề thi"
                            className="badge-rejected rounded p-1.5"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {exams.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-4 py-10 text-center" style={{ color: 'var(--color-text-muted)' }}>
                        Không có đề thi nào trong trạng thái này.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB: SUBJECTS & FACULTIES */}
      {tab === 'subjects' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <form onSubmit={handleCreateFaculty} className="ptit-card space-y-3 rounded-xl p-5">
              <h2 className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
                Thêm Khoa / Viện mới
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  required
                  placeholder="Mã (VD: DTVT)"
                  value={newFaculty.code}
                  onChange={(e) => setNewFaculty({ ...newFaculty, code: e.target.value.toUpperCase() })}
                  className="ptit-input uppercase"
                />
                <input
                  type="text"
                  required
                  placeholder="Tên khoa đầy đủ"
                  value={newFaculty.name}
                  onChange={(e) => setNewFaculty({ ...newFaculty, name: e.target.value })}
                  className="ptit-input sm:col-span-2"
                />
              </div>
              <button type="submit" className="ptit-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-sm">
                <Plus className="h-4 w-4" /> Thêm khoa
              </button>
            </form>

            <form onSubmit={handleCreateSubject} className="ptit-card space-y-3 rounded-xl p-5">
              <h2 className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
                Thêm Môn học mới
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Mã môn (VD: INT1414)"
                  value={newSubject.subject_code}
                  onChange={(e) =>
                    setNewSubject({ ...newSubject, subject_code: e.target.value.toUpperCase() })
                  }
                  className="ptit-input uppercase"
                />
                <select
                  required
                  value={newSubject.faculty_id}
                  onChange={(e) => setNewSubject({ ...newSubject, faculty_id: e.target.value })}
                  className="ptit-input"
                >
                  <option value="">-- Chọn khoa --</option>
                  {faculties.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.code} — {f.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                <input
                  type="text"
                  required
                  placeholder="Tên môn học"
                  value={newSubject.name}
                  onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                  className="ptit-input sm:col-span-3"
                />
                <input
                  type="number"
                  min={1}
                  max={10}
                  required
                  value={newSubject.credits}
                  onChange={(e) => setNewSubject({ ...newSubject, credits: Number(e.target.value) })}
                  className="ptit-input"
                  title="Số tín chỉ"
                />
              </div>
              <button type="submit" className="ptit-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-sm">
                <Plus className="h-4 w-4" /> Thêm môn học
              </button>
            </form>
          </div>

          <div className="ptit-card overflow-hidden rounded-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead
                  className="border-b text-xs font-bold uppercase"
                  style={{
                    backgroundColor: 'var(--color-surface-muted)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <tr>
                    <th className="px-4 py-3">Mã môn</th>
                    <th className="px-4 py-3">Tên môn học</th>
                    <th className="px-4 py-3">Khoa</th>
                    <th className="px-4 py-3 text-center">TC</th>
                    <th className="px-4 py-3 text-center">Số đề</th>
                    <th className="px-4 py-3 text-right">Xóa</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
                  {subjects.map((s) => (
                    <tr key={s.id} style={{ borderColor: 'var(--color-border)' }}>
                      <td className="px-4 py-2.5 font-bold" style={{ color: 'var(--color-primary)' }}>
                        {s.subject_code}
                      </td>
                      <td className="px-4 py-2.5 font-semibold" style={{ color: 'var(--color-text)' }}>
                        {s.name}
                      </td>
                      <td className="px-4 py-2.5" style={{ color: 'var(--color-text-secondary)' }}>
                        {s.faculty?.code}
                      </td>
                      <td className="px-4 py-2.5 text-center">{s.credits}</td>
                      <td className="px-4 py-2.5 text-center">{s.exam_count ?? 0}</td>
                      <td className="px-4 py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => void handleDeleteSubject(s.id)}
                          className="badge-rejected rounded p-1.5"
                          title="Xóa môn học"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB: USERS */}
      {tab === 'users' && (
        <div className="ptit-card overflow-hidden rounded-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead
                className="border-b text-xs font-bold uppercase"
                style={{
                  backgroundColor: 'var(--color-surface-muted)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <tr>
                  <th className="px-4 py-3">Họ tên</th>
                  <th className="px-4 py-3">Mã SV</th>
                  <th className="px-4 py-3">Email PTIT</th>
                  <th className="px-4 py-3">Vai trò</th>
                  <th className="px-4 py-3">Trạng thái</th>
                  <th className="px-4 py-3 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
                {usersList.map((u) => (
                  <tr key={u.id} style={{ borderColor: 'var(--color-border)' }}>
                    <td className="px-4 py-3 font-bold" style={{ color: 'var(--color-text)' }}>
                      {u.full_name}
                    </td>
                    <td className="px-4 py-3">{u.student_id || '-'}</td>
                    <td className="px-4 py-3" style={{ color: 'var(--color-text-secondary)' }}>
                      {u.email}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className="rounded px-2 py-0.5 text-xs font-bold uppercase"
                        style={{
                          backgroundColor:
                            u.role === 'admin' ? 'var(--color-primary)' : 'var(--color-surface-muted)',
                          color: u.role === 'admin' ? '#FFFFFF' : 'var(--color-text-secondary)',
                        }}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded px-2 py-0.5 text-xs font-bold ${
                          u.status === 'active' ? 'badge-approved' : 'badge-rejected'
                        }`}
                      >
                        {u.status === 'active' ? 'Hoạt động' : 'Đã khóa'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        {u.id !== user.id && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                void handleUpdateUser(u.id, {
                                  role: u.role === 'admin' ? 'student' : 'admin',
                                })
                              }
                              className="ptit-btn-secondary px-2.5 py-1 text-xs"
                            >
                              {u.role === 'admin' ? 'Hạ quyền SV' : 'Cấp Admin'}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                void handleUpdateUser(u.id, {
                                  status: u.status === 'active' ? 'locked' : 'active',
                                })
                              }
                              className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-bold ${
                                u.status === 'active' ? 'badge-rejected' : 'badge-approved'
                              }`}
                            >
                              {u.status === 'active' ? (
                                <>
                                  <Lock className="h-3 w-3" /> Khóa
                                </>
                              ) : (
                                <>
                                  <Unlock className="h-3 w-3" /> Mở khóa
                                </>
                              )}
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB: AUTO-INDEXER */}
      {tab === 'auto-index' && (
        <div className="space-y-6">
          <form onSubmit={handleScanSource} className="ptit-card space-y-4 rounded-xl p-6">
            <div>
              <h2 className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>
                Auto-Indexer — Đồng bộ nguồn đề thi công khai
              </h2>
              <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                Nhập đường dẫn GitHub Repository học tập công khai hoặc thư mục Google Drive công
                khai (cần cấu hình <code>GOOGLE_DRIVE_API_KEY</code>). Hệ thống sẽ tự nhận diện mã
                môn PTIT (VD: INT1340, BAS1150) để Admin kiểm duyệt trước khi nhập vào database.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="url"
                required
                value={sourceUrl}
                onChange={(e) => setSourceUrl(e.target.value)}
                placeholder="https://github.com/ptit-club/exam-archive hoặc https://drive.google.com/drive/folders/..."
                className="ptit-input flex-1"
              />
              <button
                type="submit"
                disabled={scanning}
                className="ptit-btn-primary inline-flex shrink-0 items-center justify-center gap-2 px-5 py-2.5 text-sm"
              >
                <DatabaseZap className="h-4 w-4" />
                {scanning ? 'Đang quét nguồn...' : 'Quét tài liệu'}
              </button>
            </div>
          </form>

          {candidates.length > 0 && (
            <div className="ptit-card overflow-hidden rounded-xl p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
                  Danh sách đề phát hiện ({candidates.length})
                </h3>
                <button
                  type="button"
                  disabled={importing}
                  onClick={() => void handleImportCandidates()}
                  className="ptit-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-sm"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {importing ? 'Đang đồng bộ...' : 'Duyệt & Nhập mục đã chọn'}
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead
                    className="border-b uppercase"
                    style={{
                      backgroundColor: 'var(--color-surface-muted)',
                      borderColor: 'var(--color-border)',
                    }}
                  >
                    <tr>
                      <th className="px-3 py-2">Chọn</th>
                      <th className="px-3 py-2">Tiêu đề</th>
                      <th className="px-3 py-2">Môn học ánh xạ</th>
                      <th className="px-3 py-2">Năm học</th>
                      <th className="px-3 py-2">Kỳ</th>
                      <th className="px-3 py-2">Loại đề</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
                    {candidates.map((c, idx) => (
                      <tr key={c.temp_id} style={{ borderColor: 'var(--color-border)' }}>
                        <td className="px-3 py-2">
                          <input
                            type="checkbox"
                            checked={c.selected}
                            onChange={(e) => {
                              const next = [...candidates];
                              next[idx] = { ...c, selected: e.target.checked };
                              setCandidates(next);
                            }}
                            className="h-4 w-4 accent-[#C8102E]"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            value={c.title}
                            onChange={(e) => {
                              const next = [...candidates];
                              next[idx] = { ...c, title: e.target.value };
                              setCandidates(next);
                            }}
                            className="ptit-input w-full py-1 text-xs"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <select
                            value={c.matched_subject_id || ''}
                            onChange={(e) => {
                              const next = [...candidates];
                              next[idx] = { ...c, matched_subject_id: e.target.value || null };
                              setCandidates(next);
                            }}
                            className="ptit-input py-1 text-xs"
                          >
                            <option value="">-- Chọn môn --</option>
                            {subjects.map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.subject_code} — {s.name}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-3 py-2">{c.academic_year}</td>
                        <td className="px-3 py-2">
                          <select
                            value={c.semester}
                            onChange={(e) => {
                              const next = [...candidates];
                              next[idx] = { ...c, semester: e.target.value as typeof c.semester };
                              setCandidates(next);
                            }}
                            className="ptit-input py-1 text-xs"
                          >
                            {SEMESTERS.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <select
                            value={c.exam_type}
                            onChange={(e) => {
                              const next = [...candidates];
                              next[idx] = { ...c, exam_type: e.target.value as typeof c.exam_type };
                              setCandidates(next);
                            }}
                            className="ptit-input py-1 text-xs"
                          >
                            {EXAM_TYPES.map((t) => (
                              <option key={t} value={t}>
                                {t}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {previewExam && (
        <PdfViewer
          isModal
          title={`${previewExam.subject?.subject_code ?? ''} — ${previewExam.title}`}
          fileUrl={previewExam.file_url}
          answerFileUrl={previewExam.answer_file_url}
          onClose={() => setPreviewExam(null)}
        />
      )}
    </div>
  );
}
