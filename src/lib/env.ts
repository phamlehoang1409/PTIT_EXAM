import { DEFAULT_ALLOWED_EMAIL_DOMAINS } from './constants';

export function getAllowedEmailDomains(): string[] {
  const raw = process.env.ALLOWED_EMAIL_DOMAINS;
  if (!raw || !raw.trim()) return [...DEFAULT_ALLOWED_EMAIL_DOMAINS];
  return raw
    .split(',')
    .map((d) => d.trim().toLowerCase().replace(/^@/, ''))
    .filter(Boolean);
}

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return Boolean(
    url &&
      anonKey &&
      url.startsWith('https://') &&
      !url.includes('your-project-ref') &&
      !anonKey.includes('your-supabase-anon-key')
  );
}

export function hasSupabaseServiceRoleKey(): boolean {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return Boolean(key && !key.includes('your-supabase-service-role-key'));
}

export function isDemoModeEnabled(): boolean {
  if (process.env.NEXT_PUBLIC_ENABLE_DEMO_MODE === 'false') {
    return false;
  }
  if (isSupabaseConfigured()) {
    return false;
  }
  return true;
}

export function getStorageBucket(): string {
  return process.env.SUPABASE_STORAGE_BUCKET || 'exams';
}

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
}
