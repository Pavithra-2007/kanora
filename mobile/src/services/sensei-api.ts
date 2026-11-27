import { isAxiosError } from 'axios';

import { apiClient } from './auth-api';

export type SenseiLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
export type SenseiMessage = { role: 'user' | 'assistant'; content: string };

export async function sendSenseiMessage(input: { level: SenseiLevel; messages: SenseiMessage[] }) {
  const { data } = await apiClient.post<{ reply: string }>('/sensei/chat', input, { timeout: 35_000 });
  return data.reply;
}

export function getSenseiErrorMessage(error: unknown) {
  if (isAxiosError<{ error?: { message?: string } }>(error)) {
    if (error.response?.data.error?.message) return error.response.data.error.message;
    if (error.response) return 'Sakura could not reply just now. Please try again.';
    if (error.code === 'ECONNABORTED') return 'Sakura took too long to respond. Please try again.';
    return 'KANORA could not reach Sakura. Check your connection and try again.';
  }
  return error instanceof Error ? error.message : 'Sakura could not reply just now. Please try again.';
}
