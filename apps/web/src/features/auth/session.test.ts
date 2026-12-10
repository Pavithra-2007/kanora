import { afterEach, describe, expect, it, vi } from 'vitest';

import { clearSession, refreshSession } from './session';

describe('refreshSession', () => {
  afterEach(() => {
    clearSession(false);
    vi.unstubAllGlobals();
  });

  it('shares one in-tab refresh promise between concurrent callers', async () => {
    let release: ((response: Response) => void) | undefined;
    const fetchMock = vi.fn(() => new Promise<Response>((resolve) => { release = resolve; }));
    vi.stubGlobal('fetch', fetchMock);
    vi.stubGlobal('navigator', { locks: { request: (_name: string, _options: unknown, callback: () => Promise<unknown>) => callback() } });

    const first = refreshSession();
    const second = refreshSession();
    expect(first).toBe(second);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    release?.(Response.json({ user: { id: '1', name: 'Kana', email: 'kana@example.com' }, accessToken: 'access' }));
    await expect(first).resolves.toMatchObject({ accessToken: 'access' });
  });

  it('treats an expired or missing refresh session response as signed out, not an error', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Response.json(
      { error: { code: 'INVALID_SESSION' } },
      { status: 401 },
    )));
    vi.stubGlobal('navigator', { locks: { request: (_name: string, _options: unknown, callback: () => Promise<unknown>) => callback() } });

    await expect(refreshSession()).resolves.toBeNull();
  });
});
