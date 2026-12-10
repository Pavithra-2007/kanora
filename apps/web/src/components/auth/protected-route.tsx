'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';

import { useAuth } from '@/features/auth/auth-provider';

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { status, error, retry } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (status === 'signed-out') {
      router.replace(`/login?next=${encodeURIComponent(pathname || '/lessons')}`);
    }
  }, [status, pathname, router]);

  if (status === 'signed-in') return children;
  return (
    <main className="auth-gate" aria-live="polite">
      {status === 'retry' ? (
        <section className="auth-gate-card">
          <h1>We couldn’t restore your session</h1>
          <p>{error ?? 'Check your connection and try again.'}</p>
          <button className="auth-primary" onClick={retry} type="button">Try again</button>
          <Link className="auth-text-link" href={`/login?next=${encodeURIComponent(pathname || '/lessons')}`}>Sign in</Link>
        </section>
      ) : <p role="status">Checking your session…</p>}
    </main>
  );
}
