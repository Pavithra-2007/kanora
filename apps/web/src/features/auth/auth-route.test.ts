import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { handleCredentialAuth, handleLogout, handleRefresh } from './auth-route';
import {
  clearRefreshCookie,
  csrfFailure,
  readRefreshCookie,
  refreshCookie,
  rateLimitAuth,
  resetAuthRateLimitForTests,
  safeNextPath,
} from './server';

const origin = 'http://kanora.local:3000';
const goodHeaders = {
  Origin: origin,
  Host: 'kanora.local:3000',
  'X-Kanora-Request': '1',
  'Content-Type': 'application/json',
};

function authRequest(path: string, headers: HeadersInit = goodHeaders, body = '{}', method = 'POST') {
  return new Request(`http://kanora.local:3000${path}`, { method, headers, body });
}

describe('web auth route adapters', () => {
  beforeEach(() => {
    vi.stubEnv('KANORA_WEB_ORIGIN', origin);
    vi.stubEnv('KANORA_API_URL', 'http://api.internal/api');
    vi.stubEnv('NODE_ENV', 'test');
    resetAuthRateLimitForTests();
  });

  afterEach(() => vi.unstubAllEnvs());

  it('sets a secure refresh cookie and strips refreshToken from login JSON', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({
      user: { id: 'u1', name: 'Kana', email: 'kana@example.com' },
      accessToken: 'access-token',
      refreshToken: 'refresh-token-value',
    })));

    const response = await handleCredentialAuth(authRequest('/api/auth/login'), 'login');
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body).not.toHaveProperty('refreshToken');
    expect(body.accessToken).toBe('access-token');
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(response.headers.get('set-cookie')).toContain('HttpOnly; Secure; SameSite=Lax; Path=/api/auth/refresh; Max-Age=2592000');
  });

  it('rotates the refresh cookie and returns no refresh token in JSON', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({
      user: { id: 'u1', name: 'Kana', email: 'kana@example.com' },
      accessToken: 'new-access',
      refreshToken: 'rotated-refresh',
    })));
    const headers = { ...goodHeaders, Cookie: 'kanora_web_refresh=old-refresh' };
    const response = await handleRefresh(authRequest('/api/auth/refresh', headers));
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body).not.toHaveProperty('refreshToken');
    expect(response.headers.get('set-cookie')).toContain('kanora_web_refresh=rotated-refresh');
    expect(response.headers.get('cache-control')).toBe('no-store');
  });

  it('treats a missing refresh cookie as signed out without requiring configuration or calling the backend', async () => {
    vi.stubEnv('KANORA_WEB_ORIGIN', '');
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const response = await handleRefresh(authRequest('/api/auth/refresh'));
    const body = await response.json();

    expect(response.status).toBe(401);
    expect(body.error.code).toBe('INVALID_SESSION');
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('clears an expired refresh cookie and returns the signed-out response', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Response.json(
      { error: { code: 'INVALID_SESSION', message: 'Your session has expired.' } },
      { status: 401 },
    )));
    const headers = { ...goodHeaders, Cookie: 'kanora_web_refresh=expired-token' };
    const response = await handleRefresh(authRequest('/api/auth/refresh', headers));
    const body = await response.json();

    expect(response.status).toBe(401);
    expect(body.error.code).toBe('INVALID_SESSION');
    expect(response.headers.get('set-cookie')).toContain('Max-Age=0');
  });

  it.each([
    ['login', (request: Request) => handleCredentialAuth(request, 'login'), '/api/auth/login', 'POST'],
    ['register', (request: Request) => handleCredentialAuth(request, 'register'), '/api/auth/register', 'POST'],
    ['refresh', handleRefresh, '/api/auth/refresh', 'POST'],
    ['logout', handleLogout, '/api/auth/refresh', 'DELETE'],
  ] as const)('rejects a missing Origin on %s', async (_label, handler, path, method) => {
    const headers: Record<string, string> = { ...goodHeaders };
    if (_label === 'refresh') headers.Cookie = 'kanora_web_refresh=refresh-token-for-csrf-test';
    delete (headers as Partial<typeof goodHeaders>).Origin;
    const response = await handler(authRequest(path, headers, '{}', method));
    expect(response.status).toBe(403);
    expect(response.headers.get('cache-control')).toBe('no-store');
  });

  it('rejects wrong Host, missing custom header, and non-JSON content types', () => {
    expect(csrfFailure(authRequest('/api/auth/login', { ...goodHeaders, Origin: 'https://attacker.example' }))).toContain('origin');
    expect(csrfFailure(authRequest('/api/auth/login', { ...goodHeaders, Host: 'attacker.example' }))).toContain('host');
    expect(csrfFailure(authRequest('/api/auth/login', { Origin: origin, Host: 'kanora.local:3000', 'Content-Type': 'application/json' }))).toContain('verification');
    expect(csrfFailure(authRequest('/api/auth/login', { ...goodHeaders, 'Content-Type': 'text/plain' }))).toContain('JSON');
  });

  it('clears the cookie when backend logout cannot be confirmed', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('upstream unavailable'); }));
    const headers = { ...goodHeaders, Cookie: 'kanora_web_refresh=old-refresh' };
    const response = await handleLogout(authRequest('/api/auth/refresh', headers, '{}', 'DELETE'));
    const body = await response.json();
    expect(response.status).toBe(502);
    expect(body.revoked).toBe(false);
    expect(body.error.message).toMatch(/could not be confirmed/);
    expect(response.headers.get('set-cookie')).toContain('Max-Age=0');
    expect(response.headers.get('cache-control')).toBe('no-store');
  });

  it('uses the expected cookie path and only disables Secure in development', () => {
    expect(refreshCookie('token', 'production')).toContain('HttpOnly; Secure; SameSite=Lax; Path=/api/auth/refresh');
    expect(refreshCookie('token', 'development')).not.toContain('Secure');
    expect(clearRefreshCookie('production')).toContain('Path=/api/auth/refresh; Max-Age=0');
    expect(readRefreshCookie(authRequest('/api/auth/refresh', { ...goodHeaders, Cookie: 'a=b; kanora_web_refresh=hello%20there' }))).toBe('hello%20there');
  });

  it('limits 20 sign-in attempts per IP per process and 15-minute window', () => {
    const request = authRequest('/api/auth/login', { ...goodHeaders, 'x-vercel-forwarded-for': '203.0.113.7' });
    for (let count = 0; count < 20; count += 1) expect(rateLimitAuth(request, 1_000)).toBeNull();
    expect(rateLimitAuth(request, 1_000)).toBeGreaterThan(0);
  });

  it.each([
    ['//attacker.example', '/'],
    ['https://attacker.example/path', '/'],
    ['/\\\\attacker.example', '/'],
    ['/lessons?tab=n5', '/lessons?tab=n5'],
  ])('sanitizes redirect %s', (input, expected) => expect(safeNextPath(input)).toBe(expected));
});
