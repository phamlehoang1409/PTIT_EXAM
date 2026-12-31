'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { User } from '@/types/database';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  demoMode: boolean;
  supabaseConfigured: boolean;
  allowedDomains: string[];
  refreshSession: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [demoMode, setDemoMode] = useState(false);
  const [supabaseConfigured, setSupabaseConfigured] = useState(false);
  const [allowedDomains, setAllowedDomains] = useState<string[]>([
    'stu.ptit.edu.vn',
    'ptit.edu.vn',
  ]);

  const refreshSession = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/session', { cache: 'no-store' });
      if (!res.ok) {
        setUser(null);
        return;
      }
      const data = await res.json();
      setUser(data.user ?? null);
      setDemoMode(Boolean(data.demoMode));
      setSupabaseConfigured(Boolean(data.supabaseConfigured));
      if (Array.isArray(data.allowedDomains)) {
        setAllowedDomains(data.allowedDomains);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  const logout = useCallback(async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        demoMode,
        supabaseConfigured,
        allowedDomains,
        refreshSession,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth phải được sử dụng bên trong AuthProvider.');
  }
  return ctx;
}
