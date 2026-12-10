import { getAccessToken, refreshSession, clearSession } from '@/features/auth/session';
import type { ApiErrorBody } from '@/types/api';

export class ApiRequestError extends Error {
  constructor(message: string, public readonly status: number, public readonly code?: string) {
    super(message);
    this.name = 'ApiRequestError';
  }
}

/** Central fetch wrapper for future web-to-Express requests. It never fabricates fallback data. */
export async function apiRequest<T>(path: `/${string}`, init?: RequestInit): Promise<T> {
  const request = () => {
    const headers = new Headers(init?.headers);
    headers.set('Accept', 'application/json');
    if (init?.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
    const token = getAccessToken();
    if (token) headers.set('Authorization', `Bearer ${token}`);
    return fetch(`/api/proxy${path}`, { ...init, headers, cache: 'no-store' });
  };

  let response = await request();
  if (response.status === 401) {
    const refreshed = await refreshSession();
    if (!refreshed) throw new ApiRequestError('Please sign in again to continue.', 401, 'UNAUTHORIZED');
    response = await request();
    if (response.status === 401) {
      clearSession();
      throw new ApiRequestError('Please sign in again to continue.', 401, 'UNAUTHORIZED');
    }
  }
  if (!response.ok) {
    let body: ApiErrorBody | undefined;
    try {
      body = await response.json() as ApiErrorBody;
    } catch {
      body = undefined;
    }
    throw new ApiRequestError(
      body?.error?.message ?? `The API request failed with status ${response.status}.`,
      response.status,
      body?.error?.code,
    );
  }

  return await response.json() as T;
}
