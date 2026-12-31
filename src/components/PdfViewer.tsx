'use client';

import React, { useState } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';

interface PdfViewerProps {
  title: string;
  fileUrl: string;
  answerFileUrl?: string | null;
  onDownload?: (kind: 'exam' | 'answer') => void;
  onClose?: () => void;
  isModal?: boolean;
  heightClass?: string;
}

function getPreviewUrl(rawUrl: string): { url: string; kind: 'pdf' | 'image' | 'external' } {
  const lower = rawUrl.toLowerCase();
  if (lower.includes('drive.google.com/file/d/')) {
    const match = rawUrl.match(/\/file\/d\/([^/]+)/);
    if (match?.[1]) {
      return { url: `https://drive.google.com/file/d/${match[1]}/preview`, kind: 'pdf' };
    }
  }
  if (/\.(png|jpe?g|webp|gif)(\?|$)/i.test(lower)) {
    return { url: rawUrl, kind: 'image' };
  }
  if (/\.(docx?)(\?|$)/i.test(lower)) {
    return { url: rawUrl, kind: 'external' };
  }
  return { url: rawUrl, kind: 'pdf' };
}

export function PdfViewer({
  title,
  fileUrl,
  answerFileUrl,
  onDownload,
  onClose,
  isModal = false,
  heightClass = 'h-[65vh] min-h-[420px] sm:h-[620px]',
}: PdfViewerProps) {
  const [activeTab, setActiveTab] = useState<'exam' | 'answer'>('exam');
  const currentRaw = activeTab === 'answer' && answerFileUrl ? answerFileUrl : fileUrl;
  const preview = getPreviewUrl(currentRaw);

  const content = (
    <div
      className={`ptit-card flex flex-col overflow-hidden rounded-xl ${
        isModal ? 'h-[90vh] w-full max-w-5xl shadow-elevated' : ''
      }`}
    >
      {/* Toolbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3"
        style={{
          backgroundColor: 'var(--color-surface-muted)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="flex min-w-0 items-center gap-2">
          <FileText className="h-5 w-5 shrink-0" style={{ color: 'var(--color-primary)' }} />
          <div className="truncate font-bold" style={{ color: 'var(--color-text)' }}>
            {title}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {answerFileUrl && (
            <div
              className="inline-flex rounded-lg border p-0.5"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border-strong)',
              }}
            >
              <button
                type="button"
                onClick={() => setActiveTab('exam')}
                className="rounded-md px-3 py-1 text-xs font-bold transition-colors"
                style={{
                  backgroundColor:
                    activeTab === 'exam' ? 'var(--color-primary)' : 'transparent',
                  color: activeTab === 'exam' ? '#FFFFFF' : 'var(--color-text-secondary)',
                }}
              >
                Đề thi
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('answer')}
                className="rounded-md px-3 py-1 text-xs font-bold transition-colors"
                style={{
                  backgroundColor:
                    activeTab === 'answer' ? 'var(--color-primary)' : 'transparent',
                  color: activeTab === 'answer' ? '#FFFFFF' : 'var(--color-text-secondary)',
                }}
              >
                Đáp án
              </button>
            </div>
          )}

          <a
            href={currentRaw}
            target="_blank"
            rel="noopener noreferrer"
            className="ptit-btn-secondary inline-flex items-center gap-1 px-3 py-1.5 text-xs"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Mở tab mới
          </a>

          {onDownload ? (
            <button
              type="button"
              onClick={() => onDownload(activeTab)}
              className="ptit-btn-primary inline-flex items-center gap-1 px-3 py-1.5 text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              Tải {activeTab === 'answer' ? 'đáp án' : 'đề thi'}
            </button>
          ) : (
            <a
              href={currentRaw.includes('?') ? `${currentRaw}&download=1` : `${currentRaw}?download=1`}
              className="ptit-btn-primary inline-flex items-center gap-1 px-3 py-1.5 text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              Tải về
            </a>
          )}

          {isModal && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng trình xem trước"
              className="rounded-md border p-1.5"
              style={{
                borderColor: 'var(--color-border-strong)',
                color: 'var(--color-text)',
                backgroundColor: 'var(--color-surface)',
              }}
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Viewer Surface */}
      <div
        className={`relative w-full ${isModal ? 'flex-1' : heightClass}`}
        style={{ backgroundColor: 'var(--color-bg)' }}
      >
        {preview.kind === 'image' ? (
          <div className="flex h-full items-center justify-center overflow-auto p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview.url}
              alt={title}
              className="max-h-full max-w-full rounded border object-contain"
              style={{ borderColor: 'var(--color-border)' }}
            />
          </div>
        ) : preview.kind === 'external' ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
            <FileText className="h-12 w-12" style={{ color: 'var(--color-primary)' }} />
            <p className="font-bold" style={{ color: 'var(--color-text)' }}>
              Tài liệu định dạng Word (DOC/DOCX)
            </p>
            <p className="max-w-md text-sm" style={{ color: 'var(--color-text-muted)' }}>
              Trình duyệt không hỗ trợ xem trực tiếp file DOCX nội bộ. Vui lòng tải xuống hoặc mở
              trong tab mới để xem đầy đủ định dạng.
            </p>
            <a
              href={currentRaw}
              target="_blank"
              rel="noopener noreferrer"
              className="ptit-btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm"
            >
              <Download className="h-4 w-4" />
              Mở / Tải tài liệu
            </a>
          </div>
        ) : (
          <iframe
            key={preview.url}
            src={preview.url}
            title={`Xem trước: ${title}`}
            className="h-full w-full border-0"
          />
        )}
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose?.();
        }}
      >
        {content}
      </div>
    );
  }

  return content;
}
