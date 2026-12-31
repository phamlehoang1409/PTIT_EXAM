'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  DatabaseZap,
  ExternalLink,
  FolderGit2,
  Globe,
  Search,
  BookOpen,
} from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import {
  buildExternalSearchLinks,
  VERIFIED_PTIT_SOURCES,
  type VerifiedExternalSource,
} from '@/lib/external-sources';

const PROVIDER_LABELS: Record<VerifiedExternalSource['provider'], string> = {
  github: 'GitHub Repository',
  studocu: 'Studocu PTIT',
  cuuduongthancong: 'Cửu Dương Thần Công',
  gdrive: 'Google Drive',
};

export default function SourcesPage() {
  const { user } = useAuth();
  const [filterProvider, setFilterProvider] = useState<'all' | VerifiedExternalSource['provider']>('all');
  const [keyword, setKeyword] = useState('');

  const filteredSources = useMemo(() => {
    return VERIFIED_PTIT_SOURCES.filter((item) => {
      if (filterProvider !== 'all' && item.provider !== filterProvider) return false;
      if (keyword.trim()) {
        const needle = keyword.trim().toLowerCase();
        const hay = `${item.name} ${item.description} ${item.tags.join(' ')} ${(item.subjectCodes ?? []).join(' ')}`.toLowerCase();
        return hay.includes(needle);
      }
      return true;
    });
  }, [filterProvider, keyword]);

  const quickSearchLinks = buildExternalSearchLinks(keyword || 'INT1306');

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--color-text)' }}>
          Kho Nguồn Đề thi &amp; Tài liệu Công khai PTIT
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm" style={{ color: 'var(--color-text-muted)' }}>
          Tổng hợp các kho lưu trữ GitHub, Studocu và Cửu Dương Thần Công công khai được sinh viên
          PTIT sử dụng rộng rãi. Quản trị viên có thể đưa trực tiếp repository GitHub vào công cụ{' '}
          <strong>Auto-Indexer</strong> để quét và kiểm duyệt tài liệu.
        </p>
      </div>

      {/* Instant External Multi-Source Search */}
      <div className="ptit-card mb-6 rounded-xl p-4 sm:p-5">
        <div className="mb-3 flex items-center gap-2 font-bold" style={{ color: 'var(--color-text)' }}>
          <Search className="h-4 w-4" style={{ color: 'var(--color-primary)' }} />
          Tra cứu nhanh theo mã môn / tên môn trên toàn bộ nguồn Google
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Nhập mã môn hoặc tên môn (VD: INT1340, BAS1150, Giải tích 1)..."
            className="ptit-input flex-1 text-sm"
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {quickSearchLinks.map((lnk) => (
            <a
              key={lnk.label}
              href={lnk.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ptit-btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 text-xs"
            >
              <Globe className="h-3.5 w-3.5" style={{ color: 'var(--color-primary)' }} />
              {lnk.label}
              <ExternalLink className="h-3 w-3 opacity-70" />
            </a>
          ))}
        </div>
      </div>

      {/* Provider Filter Tabs */}
      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {(
          [
            { id: 'all', label: `Tất cả (${VERIFIED_PTIT_SOURCES.length})` },
            { id: 'github', label: 'GitHub Repos' },
            { id: 'gdrive', label: 'Google Drive' },
            { id: 'studocu', label: 'Studocu' },
            { id: 'cuuduongthancong', label: 'Web tổng hợp' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilterProvider(tab.id)}
            className="shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors"
            style={{
              backgroundColor:
                filterProvider === tab.id ? 'var(--color-primary)' : 'var(--color-surface)',
              borderColor:
                filterProvider === tab.id ? 'var(--color-primary)' : 'var(--color-border-strong)',
              color: filterProvider === tab.id ? '#FFFFFF' : 'var(--color-text)',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Source Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredSources.map((src) => (
          <article key={src.id} className="ptit-card flex flex-col justify-between rounded-xl p-5">
            <div>
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-bold"
                  style={{
                    backgroundColor: 'var(--color-primary-soft)',
                    color: 'var(--color-primary)',
                    border: '1px solid var(--color-primary-border)',
                  }}
                >
                  {src.provider === 'github' ? (
                    <FolderGit2 className="h-3 w-3" />
                  ) : (
                    <BookOpen className="h-3 w-3" />
                  )}
                  {PROVIDER_LABELS[src.provider]}
                </span>
              </div>

              <h2 className="break-words text-base font-bold" style={{ color: 'var(--color-text)' }}>
                {src.name}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {src.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {src.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border px-2 py-0.5 text-[11px] font-semibold"
                    style={{
                      backgroundColor: 'var(--color-surface-muted)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ptit-btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 text-xs"
              >
                Mở nguồn <ExternalLink className="h-3.5 w-3.5" />
              </a>

              {src.autoIndexable && user?.role === 'admin' && (
                <Link
                  href={`/admin?tab=auto-index&source=${encodeURIComponent(src.url)}`}
                  className="ptit-btn-secondary inline-flex items-center gap-1 px-2.5 py-1.5 text-xs"
                >
                  <DatabaseZap className="h-3.5 w-3.5" />
                  Quét Auto-Index
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>

      {filteredSources.length === 0 && (
        <div className="ptit-card rounded-xl py-12 text-center text-sm" style={{ color: 'var(--color-text-muted)' }}>
          Không có nguồn cố định khớp từ khóa. Hãy dùng các nút tìm kiếm Google / Drive / GitHub /
          Studocu phía trên để tìm trực tiếp!
        </div>
      )}
    </div>
  );
}
