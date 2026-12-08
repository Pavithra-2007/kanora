import { getApiBaseUrl } from '@/lib/env';
import type { ApiErrorBody } from '@/types/api';

export class ApiRequestError extends Error {
  constructor(message: string, public readonly status: number, public readonly code?: string) {
    super(message);
    this.name = 'ApiRequestError';
  }
}

/** Central fetch wrapper for future web-to-Express requests. It never fabricates fallback data. */
export async function apiRequest<T>(path: `/${string}`, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  headers.set('Accept', 'application/json');
  if (init?.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');

  const response = await fetch(`${getApiBaseUrl()}${path}`, { ...init, headers });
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
