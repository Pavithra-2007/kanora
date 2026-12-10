/** Server-only Express API base URL. Never expose this setting to client bundles. */
export function getBackendApiUrl() {
  const configured = process.env.KANORA_API_URL?.trim();
  if (!configured) throw new Error('KANORA_API_URL is not configured for the web server.');
  return configured.replace(/\/+$/, '');
}

/** Canonical origin of this web app for same-origin CSRF checks. */
export function getWebOrigin() {
  const configured = process.env.KANORA_WEB_ORIGIN?.trim();
  if (!configured) throw new Error('KANORA_WEB_ORIGIN is not configured for the web server.');
  return new URL(configured).origin;
}
