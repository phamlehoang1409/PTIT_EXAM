import type { AutoIndexCandidate, ExamType, Semester, SubjectWithFaculty } from '@/types/database';
import { newUuid } from './demo-store';

const SUBJECT_CODE_REGEX = /\b([A-Z]{2,5}[0-9]{3,5})\b/i;
const YEAR_REGEX = /(20[1-3][0-9])[-_](20[1-3][0-9])/;

function detectExamType(fileName: string): ExamType {
  const lower = fileName.toLowerCase();
  if (lower.includes('giua') || lower.includes('midterm') || lower.includes('gk')) return 'Giữa kỳ';
  if (lower.includes('de-cuong') || lower.includes('decuong') || lower.includes('outline') || lower.includes('on-tap')) {
    return 'Đề cương';
  }
  return 'Cuối kỳ';
}

function detectSemester(fileName: string): Semester {
  const lower = fileName.toLowerCase();
  if (lower.includes('hk3') || lower.includes('he')) return 'HK3';
  if (lower.includes('hk2') || lower.includes('sem2')) return 'HK2';
  return 'HK1';
}

function detectAcademicYear(fileName: string): string {
  const match = fileName.match(YEAR_REGEX);
  if (match) return `${match[1]}-${match[2]}`;
  return '2024-2025';
}

function cleanTitleFromPath(path: string, code: string | null): string {
  const fileName = path.split('/').pop() ?? path;
  const noExt = fileName.replace(/\.(pdf|docx?|png|jpe?g|webp)$/i, '');
  const spaced = noExt.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (code && !spaced.toUpperCase().includes(code)) {
    return `[${code}] ${spaced}`;
  }
  return spaced || 'Tài liệu đề thi PTIT';
}

function matchSubject(
  code: string | null,
  subjects: SubjectWithFaculty[]
): SubjectWithFaculty | null {
  if (!code) return null;
  return subjects.find((s) => s.subject_code.toUpperCase() === code.toUpperCase()) ?? null;
}

export interface ScanSourceResult {
  provider: 'github' | 'gdrive';
  source_url: string;
  candidates: AutoIndexCandidate[];
  warning?: string;
}

function parseGitHubRepoUrl(sourceUrl: string): { owner: string; repo: string; branch?: string; path?: string } | null {
  try {
    const u = new URL(sourceUrl);
    if (!u.hostname.includes('github.com')) return null;
    const parts = u.pathname.split('/').filter(Boolean);
    if (parts.length < 2) return null;
    const [owner, repoRaw, type, branch, ...rest] = parts;
    const repo = repoRaw.replace(/\.git$/, '');
    if (type === 'tree' && branch) {
      return { owner, repo, branch, path: rest.join('/') };
    }
    return { owner, repo };
  } catch {
    return null;
  }
}

export async function scanPublicExamSource(
  sourceUrl: string,
  subjects: SubjectWithFaculty[]
): Promise<ScanSourceResult> {
  const url = new URL(sourceUrl);

  // 1. GitHub repository scanning via public GitHub API
  if (url.hostname.includes('github.com')) {
    const parsed = parseGitHubRepoUrl(sourceUrl);
    if (!parsed) {
      throw new Error('URL GitHub repository không đúng định dạng (VD: https://github.com/owner/repo).');
    }

    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'PTIT-Exam-Hub-AutoIndexer',
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const apiPath = parsed.path
      ? `https://api.github.com/repos/${parsed.owner}/${parsed.repo}/contents/${parsed.path}${parsed.branch ? `?ref=${parsed.branch}` : ''}`
      : `https://api.github.com/repos/${parsed.owner}/${parsed.repo}/git/trees/${parsed.branch || 'HEAD'}?recursive=1`;

    const res = await fetch(apiPath, { headers, cache: 'no-store' });
    if (!res.ok) {
      throw new Error(
        `Không thể đọc repository GitHub công khai (HTTP ${res.status}). Vui lòng kiểm tra repo ở chế độ public hoặc cấu hình GITHUB_TOKEN.`
      );
    }

    const data = await res.json();
    const branch = parsed.branch || 'main';
    const filePaths: Array<{ path: string; downloadUrl: string }> = [];

    if (Array.isArray(data)) {
      data.forEach((item: { type?: string; path?: string; download_url?: string }) => {
        if (item.type === 'file' && item.path && /\.(pdf|docx?|png|jpe?g|webp)$/i.test(item.path)) {
          filePaths.push({
            path: item.path,
            downloadUrl:
              item.download_url ||
              `https://raw.githubusercontent.com/${parsed.owner}/${parsed.repo}/${branch}/${item.path}`,
          });
        }
      });
    } else if (Array.isArray(data.tree)) {
      data.tree.forEach((item: { type?: string; path?: string }) => {
        if (item.type === 'blob' && item.path && /\.(pdf|docx?|png|jpe?g|webp)$/i.test(item.path)) {
          filePaths.push({
            path: item.path,
            downloadUrl: `https://raw.githubusercontent.com/${parsed.owner}/${parsed.repo}/${branch}/${item.path}`,
          });
        }
      });
    }

    const candidates: AutoIndexCandidate[] = filePaths.slice(0, 50).map((fp) => {
      const codeMatch = fp.path.match(SUBJECT_CODE_REGEX);
      const detectedCode = codeMatch ? codeMatch[1].toUpperCase() : null;
      const matched = matchSubject(detectedCode, subjects);
      return {
        temp_id: newUuid(),
        title: cleanTitleFromPath(fp.path, detectedCode),
        detected_subject_code: detectedCode,
        detected_subject_name: matched?.name ?? null,
        matched_subject_id: matched?.id ?? null,
        academic_year: detectAcademicYear(fp.path),
        semester: detectSemester(fp.path),
        exam_type: detectExamType(fp.path),
        file_url: fp.downloadUrl,
        storage_provider: 'github',
        source_path: fp.path,
      };
    });

    return {
      provider: 'github',
      source_url: sourceUrl,
      candidates,
      warning:
        candidates.length === 0
          ? 'Không tìm thấy file PDF/DOCX/ảnh đề thi nào trong repository này.'
          : undefined,
    };
  }

  // 2. Google Drive public folder scanning via Google Drive API v3
  if (url.hostname.includes('drive.google.com') || url.hostname.includes('docs.google.com')) {
    const folderMatch = sourceUrl.match(/\/folders\/([a-zA-Z0-9_-]+)/);
    const folderId = folderMatch?.[1];
    if (!folderId) {
      throw new Error(
        'Vui lòng cung cấp đường dẫn thư mục Google Drive công khai hợp lệ (chứa /folders/<id>).'
      );
    }

    const apiKey = process.env.GOOGLE_DRIVE_API_KEY;
    if (!apiKey) {
      throw new Error(
        'Chưa cấu hình biến môi trường GOOGLE_DRIVE_API_KEY để quét trực tiếp Google Drive API v3. Vui lòng thêm GOOGLE_DRIVE_API_KEY vào .env.local / Vercel.'
      );
    }

    const q = encodeURIComponent(`'${folderId}' in parents and trashed = false`);
    const driveUrl = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name,mimeType,webViewLink)&pageSize=50&key=${apiKey}`;
    const res = await fetch(driveUrl, { cache: 'no-store' });
    if (!res.ok) {
      throw new Error(
        `Google Drive API trả về lỗi (HTTP ${res.status}). Hãy đảm bảo thư mục đang ở chế độ chia sẻ công khai.`
      );
    }

    const payload = (await res.json()) as {
      files?: Array<{ id: string; name: string; mimeType: string; webViewLink?: string }>;
    };
    const files = (payload.files ?? []).filter((f) =>
      /\.(pdf|docx?|png|jpe?g|webp)$/i.test(f.name) || f.mimeType === 'application/pdf'
    );

    const candidates: AutoIndexCandidate[] = files.map((f) => {
      const codeMatch = f.name.match(SUBJECT_CODE_REGEX);
      const detectedCode = codeMatch ? codeMatch[1].toUpperCase() : null;
      const matched = matchSubject(detectedCode, subjects);
      return {
        temp_id: newUuid(),
        title: cleanTitleFromPath(f.name, detectedCode),
        detected_subject_code: detectedCode,
        detected_subject_name: matched?.name ?? null,
        matched_subject_id: matched?.id ?? null,
        academic_year: detectAcademicYear(f.name),
        semester: detectSemester(f.name),
        exam_type: detectExamType(f.name),
        file_url: f.webViewLink || `https://drive.google.com/file/d/${f.id}/view`,
        storage_provider: 'gdrive',
        source_path: f.name,
      };
    });

    return {
      provider: 'gdrive',
      source_url: sourceUrl,
      candidates,
      warning:
        candidates.length === 0
          ? 'Không tìm thấy file đề thi PDF/DOCX/ảnh trong thư mục Google Drive này.'
          : undefined,
    };
  }

  throw new Error('Nguồn không được hỗ trợ. Chỉ hỗ trợ GitHub hoặc Google Drive công khai.');
}
