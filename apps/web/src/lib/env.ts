const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL?.trim();

/** The public API origin is safe to expose. Never add credentials or provider keys here. */
export function getApiBaseUrl() {
  if (!configuredApiUrl) {
    throw new Error('NEXT_PUBLIC_API_URL is not configured. Copy apps/web/.env.example to apps/web/.env.local.');
  }

  return configuredApiUrl.replace(/\/+$/, '');
}
