import axios, { create, isAxiosError, type InternalAxiosRequestConfig } from 'axios';

import { appEnvironment } from '@/constants/environment';
import { clearSession, readSession, saveSession } from './auth-storage';
import type { User } from '@/types/auth';

export type AuthResponse = {
  user: User;
  accessToken: string;
  refreshToken: string;
};

type RefreshResponse = AuthResponse;
type ApiErrorBody = { error?: { message?: string; code?: string } };
type RetryConfig = InternalAxiosRequestConfig & { _authRetry?: boolean };

const apiOrigin = appEnvironment.publicApiUrl?.trim().replace(/\/+$/, '');
const apiBaseUrl = apiOrigin ? `${apiOrigin}/api` : undefined;

export const apiClient = create({
  baseURL: apiBaseUrl,
  timeout: 15_000,
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
});

let refreshInFlight: Promise<RefreshResponse> | null = null;

apiClient.interceptors.request.use(async (config) => {
  if (!apiBaseUrl) {
    throw new Error('The KANORA API address is not configured. Set EXPO_PUBLIC_API_URL and restart Expo.');
  }
  const { accessToken } = await readSession();
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!isAxiosError<ApiErrorBody>(error)) throw error;
    const config = error.config as RetryConfig | undefined;
    const isAuthEndpoint = /\/auth\/(login|register|refresh|logout)(?:\?|$)/.test(config?.url ?? '');
    if (error.response?.status !== 401 || !config || config._authRetry || isAuthEndpoint) throw error;

    const { refreshToken } = await readSession();
    if (!refreshToken || !apiBaseUrl) {
      await clearSession();
      throw error;
    }

    config._authRetry = true;
    try {
      if (!refreshInFlight) {
        refreshInFlight = axios.post<RefreshResponse>(`${apiBaseUrl}/auth/refresh`, { refreshToken }, { timeout: 15_000 })
          .then(async ({ data }) => {
            await saveSession({ accessToken: data.accessToken, refreshToken: data.refreshToken });
            return data;
          })
          .finally(() => {
            refreshInFlight = null;
          });
      }
      const refreshed = await refreshInFlight;
      config.headers.Authorization = `Bearer ${refreshed.accessToken}`;
      return await apiClient(config);
    } catch (refreshError) {
      // Keep the saved session when refresh failed because the API is offline; clear it only
      // when the backend explicitly rejects the refresh token.
      if (isAxiosError(refreshError) && refreshError.response?.status === 401) {
        await clearSession();
      }
      throw refreshError;
    }
  },
);

function assertApiConfigured() {
  if (!apiBaseUrl) {
    throw new Error('The KANORA API address is not configured. Set EXPO_PUBLIC_API_URL and restart Expo.');
  }
}

export async function registerAccount(input: { name: string; email: string; password: string }) {
  assertApiConfigured();
  const { data } = await apiClient.post<AuthResponse>('/auth/register', input);
  await saveSession({ accessToken: data.accessToken, refreshToken: data.refreshToken });
  return data.user;
}

export async function loginAccount(input: { email: string; password: string }) {
  assertApiConfigured();
  const { data } = await apiClient.post<AuthResponse>('/auth/login', input);
  await saveSession({ accessToken: data.accessToken, refreshToken: data.refreshToken });
  return data.user;
}

export async function restoreAccount() {
  const session = await readSession();
  if (!session.refreshToken) return null;
  try {
    assertApiConfigured();
    const { data } = await apiClient.get<{ user: User }>('/auth/me');
    return data.user;
  } catch {
    return null;
  }
}

export async function logoutAccount() {
  const { refreshToken } = await readSession();
  try {
    if (refreshToken && apiBaseUrl) {
      await apiClient.post('/auth/logout', { refreshToken });
    }
  } catch {
    // Always allow local sign-out when the API is unavailable.
  }
  await clearSession();
}

export function getAuthErrorMessage(error: unknown) {
  if (isAxiosError<ApiErrorBody>(error)) {
    if (error.response?.data?.error?.message) return error.response.data.error.message;
    if (error.response) return 'We could not complete that request. Please try again.';
    return 'KANORA could not reach the server. Check the connection and try again.';
  }
  return error instanceof Error ? error.message : 'Something went wrong. Please try again.';
}
