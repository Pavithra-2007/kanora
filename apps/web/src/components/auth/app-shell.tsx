'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';

import { PublicHeader, SiteHeader } from '@/components/layout/site-header';
import { getLoginRedirect, getRouteDecision } from '@/features/auth/app-route-state';
import { useAuth } from '@/features/auth/auth-provider';

function SessionLoading({ retry = false, onRetry }: { retry?: boolean; onRetry?: () => void }) {
  return (
    <main className="session-gate" aria-live="polite">
      <section className="session-gate-card">
        <span aria-hidden="true" className="session-gate-flower">花</span>
        <h1>{retry ? 'We couldn’t restore your session' : 'Restoring your learning space'}</h1>
        <p>{retry ? 'Check your connection, then try again.' : 'One moment while we check your sign-in.'}</p>
        {retry ? <button className="auth-primary" onClick={onRetry} type="button">Try again</button> : <span className="session-spinner" role="status" aria-label="Loading" />}
        {retry ? <p className="session-links"><Link href="/login">Log in</Link><Link href="/register">Sign up</Link></p> : null}
      </section>
    </main>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const { status, retry } = useAuth();
  const pathname = usePathname() || '/';
  const router = useRouter();
  const decision = getRouteDecision(status, pathname);

  useEffect(() => {
    if (decision === 'redirect-home') router.replace('/home');
    if (decision === 'redirect-login') {
      const search = typeof window === 'undefined' ? '' : window.location.search;
      router.replace(getLoginRedirect(pathname, search));
    }
  }, [decision, pathname, router]);

  if (decision === 'loading' || decision === 'redirect-home' || decision === 'redirect-login') return <SessionLoading />;
  if (decision === 'retry') return <SessionLoading onRetry={retry} retry />;
  if (decision === 'show-authenticated') {
    return <div className="authenticated-shell"><SiteHeader />{children}</div>;
  }
  return <div className={pathname === '/' ? 'public-shell' : 'public-auth-shell'}>{pathname === '/' ? <PublicHeader /> : null}{children}</div>;
}
