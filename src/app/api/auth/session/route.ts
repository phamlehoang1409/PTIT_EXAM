import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getAllowedEmailDomains, isDemoModeEnabled, isSupabaseConfigured } from '@/lib/env';

export async function GET() {
  const user = await getCurrentUser();
  return NextResponse.json({
    authenticated: Boolean(user),
    user,
    demoMode: isDemoModeEnabled(),
    supabaseConfigured: isSupabaseConfigured(),
    allowedDomains: getAllowedEmailDomains(),
  });
}
