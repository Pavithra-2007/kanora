import { getBackendApiUrl, getWebOrigin } from '@/lib/env';
import { safeNextPath } from './redirect';
export { safeNextPath };

export const REFRESH_COOKIE = 'kanora_web_refresh';
export const REFRESH_COOKIE_PATH = '/api/auth/refresh';
export const REFRESH_TTL_SECONDS = 30 * 24 * 60 * 60;
export const CSRF_HEADER = 'x-kanora-request';

export function noStoreHeaders(extra?: HeadersInit) {
  const headers = new Headers(extra);
  headers.set('Cache-Control', 'no-store');
  return headers;
}

export function csrfFailure(request: Request) {
  let expected: URL;
  try {
    expected = new URL(getWebOrigin());
  } catch {
    return 'Web origin is not configured.';
  }

  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || origin !== expected.origin) return 'Request origin is not allowed.';
  if (!host || host.toLowerCase() !== expected.host.toLowerCase()) return 'Request host is not allowed.';
  if (request.headers.get(CSRF_HEADER) !== '1') return 'Request verification failed.';
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type') ?? '')) {
    return 'A JSON request is required.';
  }
  return null;
}

export function readRefreshCookie(request: Request) {
  const cookieHeader = request.headers.get('cookie') ?? '';
  for (const part of cookieHeader.split(';')) {
    const [name, ...value] = part.trim().split('=');
    if (name === REFRESH_COOKIE) return value.join('=');
  }
  return null;
}

export function refreshCookie(token: string, nodeEnv = process.env.NODE_ENV) {
  const secure = nodeEnv !== 'development' ? '; Secure' : '';
  return `${REFRESH_COOKIE}=${encodeURIComponent(token)}; HttpOnly${secure}; SameSite=Lax; Path=${REFRESH_COOKIE_PATH}; Max-Age=${REFRESH_TTL_SECONDS}`;
}

export function clearRefreshCookie(nodeEnv = process.env.NODE_ENV) {
  const secure = nodeEnv !== 'development' ? '; Secure' : '';
  return `${REFRESH_COOKIE}=; HttpOnly${secure}; SameSite=Lax; Path=${REFRESH_COOKIE_PATH}; Max-Age=0`;
}

export function authJson(status: number, body: unknown, headers?: HeadersInit) {
  return Response.json(body, { status, headers: noStoreHeaders(headers) });
}

export async function callBackendAuth(path: 'login' | 'register' | 'refresh' | 'logout', body: unknown) {
  return fetch(`${getBackendApiUrl()}/auth/${path}`, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store',
  });
}

export async function readBackendBody(response: Response) {
  try {
    return await response.json() as Record<string, unknown>;
  } catch {
    return { error: { message: 'The server returned an unreadable response.' } };
  }
}

type Attempt = { count: number; resetAt: number };
const attempts = new Map<string, Attempt>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 20;

/** A best-effort per-process throttle. Vercel/serverless instances do not share this map. */
export function rateLimitAuth(request: Request, now = Date.now()) {
  for (const [key, attempt] of attempts) if (attempt.resetAt <= now) attempts.delete(key);

  // Vercel overwrites this platform header with the client address. Other hosting
  // platforms must configure an equivalent trusted header before deployment.
  const ip = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const key = `${ip}:${new URL(request.url).pathname}`;
  const attempt = attempts.get(key);
  if (!attempt || attempt.resetAt <= now) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return null;
  }
  attempt.count += 1;
  if (attempt.count > MAX_ATTEMPTS) return Math.ceil((attempt.resetAt - now) / 1000);
  return null;
}

export function resetAuthRateLimitForTests() {
  attempts.clear();
}
