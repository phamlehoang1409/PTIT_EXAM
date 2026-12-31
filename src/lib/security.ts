import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { ALLOWED_UPLOAD_MIME_TYPES, MAX_UPLOAD_SIZE_BYTES } from './constants';
import type { UserRole } from '@/types/database';

const DEFAULT_DEV_SECRET = 'ptit-exam-hub-local-dev-session-secret-change-in-prod';

function getSessionSecret(): string {
  return process.env.SESSION_SECRET || DEFAULT_DEV_SECRET;
}

export interface SessionPayload {
  userId: string;
  email: string;
  role: UserRole;
  exp: number;
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 10);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export function signSessionToken(payload: Omit<SessionPayload, 'exp'>, ttlSeconds = 60 * 60 * 24 * 7): string {
  const fullPayload: SessionPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const encoded = Buffer.from(JSON.stringify(fullPayload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${signature}`;
}

export function verifySessionToken(token: string | undefined | null): SessionPayload | null {
  if (!token || !token.includes('.')) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, signature] = parts;
  if (!encoded || !signature) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(signature);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as SessionPayload;
    if (!parsed.userId || !parsed.email || !parsed.role || !parsed.exp) return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function validateUploadFile(file: { size: number; type: string; name: string }): {
  valid: boolean;
  error?: string;
} {
  if (!file || file.size <= 0) {
    return { valid: false, error: 'File rỗng hoặc không hợp lệ.' };
  }
  if (file.size > MAX_UPLOAD_SIZE_BYTES) {
    return { valid: false, error: 'Dung lượng file vượt quá giới hạn 20MB.' };
  }
  const lowerName = file.name.toLowerCase();
  const hasAllowedExt = ['.pdf', '.doc', '.docx', '.png', '.jpg', '.jpeg', '.webp'].some((ext) =>
    lowerName.endsWith(ext)
  );
  const hasAllowedMime = (ALLOWED_UPLOAD_MIME_TYPES as readonly string[]).includes(file.type);
  if (!hasAllowedMime && !hasAllowedExt) {
    return {
      valid: false,
      error: 'Chỉ hỗ trợ định dạng PDF, DOC, DOCX, PNG, JPG hoặc WEBP.',
    };
  }
  return { valid: true };
}

export function sanitizeFileName(name: string): string {
  const base = name.replace(/[^a-zA-Z0-9._-]/g, '_').replace(/_+/g, '_');
  return base.slice(0, 100) || 'exam.pdf';
}
