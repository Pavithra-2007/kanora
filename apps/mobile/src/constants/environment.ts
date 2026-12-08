/** Public, non-secret app configuration supplied through Expo's EXPO_PUBLIC_ variables. */
export const appEnvironment = {
  name: process.env.EXPO_PUBLIC_APP_ENV ?? (__DEV__ ? 'development' : 'production'),
  publicApiUrl: process.env.EXPO_PUBLIC_API_URL,
} as const;

/** Reject accidental client-side use of private key names in future config additions. */
export function assertPublicEnvironmentKey(key: string) {
  if (!key.startsWith('EXPO_PUBLIC_')) {
    throw new Error(`Client environment key "${key}" must use the EXPO_PUBLIC_ prefix.`);
  }
}
