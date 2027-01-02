'use client';

import React, { useEffect, useState } from 'react';
import { Download, ExternalLink, FileText, Globe, X } from 'lucide-react';

interface PdfViewerProps {
  title: string;
  fileUrl: string;
  answerFileUrl?: string | null;
  onDownload?: (kind: 'exam' | 'answer') => void;
  onClose?: () => void;
  isModal?: boolean;
  heightClass?: string;
}

const ALLOWED_PROXY_PREFIXES = [
  'https://raw.githubusercontent.com/khoivux/DocsPTIT/',
  'https://raw.githubusercontent.com/0xl4p/Giao-Trinh-PTIT/',
  'https://raw.githubusercontent.com/nvbangg/PTIT-Docs/',
  'https://raw.githubusercontent.com/ToiGhetPTIT/awesome-ptit/',
  'https://raw.githubusercontent.com/NgTienHungg/PTIT-Source/',
  'https://raw.githubusercontent.com/NguyenHoangHaiD21PTIT/INT1332_LAP_TRINH_HUONG_DOI_TUONG_HK20231/',
];

const NON_EMBEDDABLE_HOSTS = [
  'studocu.com',
  'studocu.vn',
  'cuuduongthancong.com',
  'github.com',
];

function getPreviewUrl(rawUrl: string): {
  url: string;
  downloadUrl: string;
  kind: 'pdf' | 'image' | 'external' | 'docx';
  hostLabel?: string;
} {
  const lower = rawUrl.toLowerCase();

  // Google Drive folder links cannot be embedded inside an iframe (403)
  if (lower.includes('drive.google.com/drive/folders/')) {
    return {
      url: rawUrl,
      downloadUrl: rawUrl,
      kind: 'external',
      hostLabel: 'Google Drive',
    };
  }

  // Google Drive direct preview
  if (lower.includes('drive.google.com/file/d/')) {
    const match = rawUrl.match(/\/file\/d\/([^/]+)/);
    if (match?.[1]) {
      return {
        url: `https://drive.google.com/file/d/${match[1]}/preview`,
        downloadUrl: `https://drive.google.com/uc?export=download&id=${match[1]}`,
        kind: 'pdf',
      };
    }
  }

  // Verified GitHub raw PDFs -> stream inline via our allowlisted pdf-proxy
  if (
    lower.endsWith('.pdf') &&
    ALLOWED_PROXY_PREFIXES.some((prefix) => rawUrl.startsWith(prefix))
  ) {
    const encoded = encodeURIComponent(rawUrl);
    return {
      url: `/api/pdf-proxy?url=${encoded}`,
      downloadUrl: `/api/pdf-proxy?url=${encoded}&download=1`,
      kind: 'pdf',
    };
  }

  if (/\.(png|jpe?g|webp|gif)(\?|$)/i.test(lower)) {
    return { url: rawUrl, downloadUrl: rawUrl, kind: 'image' };
  }

  if (/\.(docx?)(\?|$)/i.test(lower)) {
    return { url: rawUrl, downloadUrl: rawUrl, kind: 'docx' };
  }

  // Detect websites that send X-Frame-Options: DENY (Studocu, GitHub repo pages, etc.)
  try {
    const u = new URL(rawUrl);
    const host = u.hostname.replace(/^www\./, '');
    if (NON_EMBEDDABLE_HOSTS.some((blocked) => host === blocked || host.endsWith(`.${blocked}`))) {
      return {
        url: rawUrl,
        downloadUrl: rawUrl,
        kind: 'external',
        hostLabel: host,
      };
    }
  } catch {
    // local path like /api/exams/.../file
  }

  return {
    url: rawUrl,
    downloadUrl: rawUrl.includes('?') ? `${rawUrl}&download=1` : `${rawUrl}?download=1`,
    kind: 'pdf',
  };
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
  const [useWebViewer, setUseWebViewer] = useState(false);
  const currentRaw = activeTab === 'answer' && answerFileUrl ? answerFileUrl : fileUrl;
  const preview = getPreviewUrl(currentRaw);

  const isGitHubRawPdf =
    currentRaw.toLowerCase().endsWith('.pdf') &&
    ALLOWED_PROXY_PREFIXES.some((prefix) => currentRaw.startsWith(prefix));

  // Mobile browsers render native PDF iframes zoomed out in a tiny left strip;
  // default to Google Docs Web Viewer on < 768px for crisp full-width mobile reading.
  useEffect(() => {
    if (isGitHubRawPdf && typeof window !== 'undefined' && window.innerWidth < 768) {
      setUseWebViewer(true);
    }
  }, [isGitHubRawPdf]);

  const iframeSrc =
    preview.kind === 'pdf' && useWebViewer && isGitHubRawPdf
      ? `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(currentRaw)}`
      : preview.kind === 'pdf' && preview.url.startsWith('/api/pdf-proxy')
      ? `${preview.url}#view=FitH`
      : preview.url;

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

        <div className="grid w-full grid-cols-2 gap-1.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-2">
          {answerFileUrl && (
            <div
              className="col-span-2 inline-flex rounded-lg border p-0.5 sm:col-span-1"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border-strong)',
              }}
            >
              <button
                type="button"
                onClick={() => setActiveTab('exam')}
                className="flex-1 rounded-md px-3 py-1 text-xs font-bold transition-colors"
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
                className="flex-1 rounded-md px-3 py-1 text-xs font-bold transition-colors"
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

          {isGitHubRawPdf && (
            <button
              type="button"
              onClick={() => setUseWebViewer((prev) => !prev)}
              className="ptit-btn-secondary inline-flex items-center justify-center gap-1 px-2 py-1.5 text-[11px] sm:px-2.5 sm:text-xs"
              title="Dùng khi trình duyệt hoặc IDM tự động tải file PDF về máy"
            >
              <Globe className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{useWebViewer ? 'Trình đọc gốc' : 'Chống tự tải'}</span>
            </button>
          )}

          <a
            href={preview.kind === 'pdf' ? iframeSrc : currentRaw}
            target="_blank"
            rel="noopener noreferrer"
            className="ptit-btn-secondary inline-flex items-center justify-center gap-1 px-2 py-1.5 text-[11px] sm:px-3 sm:text-xs"
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Mở tab mới</span>
          </a>

          {onDownload ? (
            <button
              type="button"
              onClick={() => onDownload(activeTab)}
              className="ptit-btn-primary col-span-2 inline-flex items-center justify-center gap-1 px-3 py-1.5 text-xs sm:col-span-1"
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              Tải {activeTab === 'answer' ? 'đáp án' : 'đề thi'}
            </button>
          ) : (
            <a
              href={preview.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ptit-btn-primary col-span-2 inline-flex items-center justify-center gap-1 px-3 py-1.5 text-xs sm:col-span-1"
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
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
          <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center sm:p-10">
            <div
              className="flex h-16 w-16 items-center justify-center rounded-full"
              style={{
                backgroundColor: 'var(--color-primary-soft)',
                color: 'var(--color-primary)',
              }}
            >
              <Globe className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>
              Tài liệu lưu trữ ngoài ({preview.hostLabel})
            </h3>
            <p className="max-w-lg text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
              Trang web <strong>{preview.hostLabel}</strong> không cho phép nhúng trực tiếp trong
              khung xem trước (chính sách bảo mật <code>X-Frame-Options</code>). Vui lòng bấm nút
              bên dưới để mở xem trực tiếp tài liệu gốc trong tab mới.
            </p>
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              <a
                href={currentRaw}
                target="_blank"
                rel="noopener noreferrer"
                className="ptit-btn-primary inline-flex items-center gap-2 px-6 py-2.5 text-sm"
              >
                <ExternalLink className="h-4 w-4" />
                Mở tài liệu gốc trên {preview.hostLabel}
              </a>
            </div>
          </div>
        ) : preview.kind === 'docx' ? (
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
              href={preview.downloadUrl}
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
            key={iframeSrc}
            src={iframeSrc}
            title={`Xem trước: ${title}`}
            className="absolute inset-0 block h-full w-full border-0"
            style={{ width: '100%', height: '100%' }}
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
