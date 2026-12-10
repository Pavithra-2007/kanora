export type AuthStatus = 'restoring' | 'signed-in' | 'signed-out' | 'retry';
export type RouteDecision = 'loading' | 'show-public' | 'show-authenticated' | 'redirect-home' | 'redirect-login' | 'retry';

const publicPaths = new Set(['/', '/login', '/register']);
const authPaths = new Set(['/login', '/register']);

export function getRouteDecision(status: AuthStatus, pathname: string): RouteDecision {
  if (status === 'restoring') return 'loading';
  if (status === 'retry') return publicPaths.has(pathname) ? 'show-public' : 'retry';
  if (status === 'signed-in') return publicPaths.has(pathname) ? 'redirect-home' : 'show-authenticated';
  if (pathname === '/') return 'show-public';
  if (authPaths.has(pathname)) return 'show-public';
  return 'redirect-login';
}

export function getLoginRedirect(pathname: string, search = '') {
  const requested = pathname.startsWith('/') && !pathname.startsWith('//') ? `${pathname}${search}` : '/home';
  return `/login?next=${encodeURIComponent(requested)}`;
}
