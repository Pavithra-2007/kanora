'use client';

import { createContext, useContext, useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from 'react';

import {
  getSessionSnapshot,
  logoutSession,
  refreshSession,
  submitCredentials,
  subscribeSession,
  type AuthUser,
} from './session';

type AuthContextValue = {
  user: AuthUser | null;
  status: 'restoring' | 'signed-in' | 'signed-out' | 'retry';
  error: string | null;
  retry: () => void;
  login: (input: Record<string, string>) => Promise<void>;
  register: (input: Record<string, string>) => Promise<void>;
  logout: () => Promise<boolean>;
};

const AuthContext = createContext<AuthContextValue | null>(null);
const serverSnapshot = { user: null, accessToken: null };

export function AuthProvider({ children }: { children: ReactNode }) {
  const session = useSyncExternalStore(subscribeSession, getSessionSnapshot, () => serverSnapshot);
  const [status, setStatus] = useState<AuthContextValue['status']>('restoring');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    refreshSession().then((restored) => {
      if (active) setStatus(restored ? 'signed-in' : 'signed-out');
    }).catch((cause: unknown) => {
      if (active) {
        setStatus('retry');
        setError(cause instanceof Error ? cause.message : 'Your session could not be restored. Try again.');
      }
    });
    return () => { active = false; };
  }, []);

  const retry = () => {
    setStatus('restoring');
    setError(null);
    refreshSession().then((restored) => setStatus(restored ? 'signed-in' : 'signed-out')).catch((cause: unknown) => {
      setStatus('retry');
      setError(cause instanceof Error ? cause.message : 'Your session could not be restored. Try again.');
    });
  };

  const value = useMemo<AuthContextValue>(() => ({
    user: session.user,
    status: session.accessToken ? 'signed-in' : status === 'signed-in' ? 'signed-out' : status,
    error,
    retry,
    login: async (input) => {
      setError(null);
      await submitCredentials('login', input);
      setStatus('signed-in');
    },
    register: async (input) => {
      setError(null);
      await submitCredentials('register', input);
      setStatus('signed-in');
    },
    logout: async () => {
      const confirmed = await logoutSession();
      setStatus('signed-out');
      return confirmed;
    },
  }), [session.user, session.accessToken, status, error]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider.');
  return context;
}
