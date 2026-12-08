import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const ACCESS_TOKEN_KEY = 'kanora.access-token';
const REFRESH_TOKEN_KEY = 'kanora.refresh-token';

export type StoredSession = {
  accessToken: string | null;
  refreshToken: string | null;
};

// Browser sessions stay in memory; native Android/iOS use the OS secure storage.
let browserSession: StoredSession = { accessToken: null, refreshToken: null };

export async function readSession(): Promise<StoredSession> {
  if (Platform.OS === 'web') return browserSession;
  const [accessToken, refreshToken] = await Promise.all([
    SecureStore.getItemAsync(ACCESS_TOKEN_KEY),
    SecureStore.getItemAsync(REFRESH_TOKEN_KEY),
  ]);
  return { accessToken, refreshToken };
}

export async function saveSession(session: { accessToken: string; refreshToken: string }) {
  if (Platform.OS === 'web') {
    browserSession = session;
    return;
  }
  await Promise.all([
    SecureStore.setItemAsync(ACCESS_TOKEN_KEY, session.accessToken),
    SecureStore.setItemAsync(REFRESH_TOKEN_KEY, session.refreshToken),
  ]);
}

export async function clearSession() {
  if (Platform.OS === 'web') {
    browserSession = { accessToken: null, refreshToken: null };
    return;
  }
  await Promise.all([
    SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY),
    SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY),
  ]);
}
