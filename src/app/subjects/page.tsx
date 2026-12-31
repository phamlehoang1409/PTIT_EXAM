'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { BookOpen, Search, ArrowRight } from 'lucide-react';
import type { Faculty, SubjectWithFaculty } from '@/types/database';

export default function SubjectsPage() {
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [subjects, setSubjects] = useState<SubjectWithFaculty[]>([]);
  const [selectedFaculty, setSelectedFaculty] = useState('');
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void (async () => {
      const [facRes, subjRes] = await Promise.all([
        fetch('/api/faculties'),
        fetch('/api/subjects'),
      ]);
      if (facRes.ok) setFaculties((await facRes.json()).data ?? []);
      if (subjRes.ok) setSubjects((await subjRes.json()).data ?? []);
      setLoading(false);
    })();
  }, []);

  const filtered = subjects.filter((s) => {
    if (selectedFaculty && s.faculty_id !== selectedFaculty) return false;
    if (q.trim()) {
      const needle = q.trim().toLowerCase();
      return (
        s.subject_code.toLowerCase().includes(needle) ||
        s.name.toLowerCase().includes(needle)
      );
    }
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold" style={{ color: 'var(--color-text)' }}>
          Danh mục Môn học PTIT
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
          Tra cứu mã môn học, số tín chỉ và số lượng đề thi đã được kiểm duyệt.
        </p>
      </div>

      <div className="ptit-card mb-6 flex flex-col gap-3 rounded-xl p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
            style={{ color: 'var(--color-text-muted)' }}
          />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Tìm theo mã môn (VD: INT1340) hoặc tên môn học..."
            className="ptit-input w-full pl-9 text-sm"
          />
        </div>
        <select
          value={selectedFaculty}
          onChange={(e) => setSelectedFaculty(e.target.value)}
          className="ptit-input text-sm sm:w-64"
        >
          <option value="">Tất cả khoa / viện</option>
          {faculties.map((f) => (
            <option key={f.id} value={f.id}>
              {f.code} — {f.name}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="py-12 text-center text-sm" style={{ color: 'var(--color-text-muted)' }}>
          Đang tải danh mục môn học...
        </div>
      ) : (
        <div className="ptit-card overflow-hidden rounded-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead
                className="border-b text-xs font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: 'var(--color-surface-muted)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-secondary)',
                }}
              >
                <tr>
                  <th className="px-4 py-3">Mã môn</th>
                  <th className="px-4 py-3">Tên môn học</th>
                  <th className="px-4 py-3">Khoa / Viện</th>
                  <th className="px-4 py-3 text-center">Tín chỉ</th>
                  <th className="px-4 py-3 text-center">Số đề thi</th>
                  <th className="px-4 py-3 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
                {filtered.map((subj) => (
                  <tr
                    key={subj.id}
                    className="transition-colors hover:bg-[var(--color-primary-soft)]"
                    style={{ borderColor: 'var(--color-border)' }}
                  >
                    <td className="px-4 py-3">
                      <span
                        className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-bold"
                        style={{ backgroundColor: 'var(--color-primary)', color: '#FFFFFF' }}
                      >
                        <BookOpen className="h-3 w-3" />
                        {subj.subject_code}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-bold" style={{ color: 'var(--color-text)' }}>
                      {subj.name}
                    </td>
                    <td className="px-4 py-3" style={{ color: 'var(--color-text-secondary)' }}>
                      {subj.faculty?.name || '-'}
                    </td>
                    <td className="px-4 py-3 text-center" style={{ color: 'var(--color-text)' }}>
                      {subj.credits}
                    </td>
                    <td className="px-4 py-3 text-center font-bold" style={{ color: 'var(--color-primary)' }}>
                      {subj.exam_count ?? 0}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/exams?subject_code=${encodeURIComponent(subj.subject_code)}`}
                        className="inline-flex items-center gap-1 font-bold hover:underline"
                        style={{ color: 'var(--color-primary)' }}
                      >
                        Xem đề <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-10 text-center text-sm"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      Không tìm thấy môn học nào khớp từ khóa.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
