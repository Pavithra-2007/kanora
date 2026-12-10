import {
  authJson,
  callBackendAuth,
  clearRefreshCookie,
  csrfFailure,
  noStoreHeaders,
  rateLimitAuth,
  readBackendBody,
  readRefreshCookie,
  refreshCookie,
} from './server';

export async function handleCredentialAuth(request: Request, path: 'login' | 'register') {
  const csrf = csrfFailure(request);
  if (csrf) return authJson(403, { error: { code: 'CSRF_REJECTED', message: csrf } });
  const retryAfter = rateLimitAuth(request);
  if (retryAfter !== null) {
    return authJson(429, { error: { code: 'RATE_LIMITED', message: 'Too many attempts. Please try again later.' } }, { 'Retry-After': String(retryAfter) });
  }

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return authJson(400, { error: { code: 'INVALID_JSON', message: 'Request body must be valid JSON.' } });
  }

  let upstream: Response;
  try {
    upstream = await callBackendAuth(path, input);
  } catch {
    return authJson(502, { error: { code: 'API_UNAVAILABLE', message: 'KANORA could not reach the server. Check the connection and try again.' } });
  }
  const body = await readBackendBody(upstream);
  if (!upstream.ok) return authJson(upstream.status, body);

  const refreshToken = body.refreshToken;
  const accessToken = body.accessToken;
  if (typeof refreshToken !== 'string' || typeof accessToken !== 'string') {
    return authJson(502, { error: { code: 'INVALID_AUTH_RESPONSE', message: 'The server returned an incomplete sign-in response.' } });
  }

  const safeBody = { ...body };
  delete safeBody.refreshToken;
  return authJson(upstream.status, safeBody, { 'Set-Cookie': refreshCookie(refreshToken) });
}

export async function handleRefresh(request: Request) {
  const refreshToken = readRefreshCookie(request);
  if (!refreshToken) return authJson(401, { error: { code: 'INVALID_SESSION', message: 'Your session has expired. Please sign in again.' } });
  const csrf = csrfFailure(request);
  if (csrf) return authJson(403, { error: { code: 'CSRF_REJECTED', message: csrf } });

  let upstream: Response;
  try {
    upstream = await callBackendAuth('refresh', { refreshToken });
  } catch {
    return authJson(502, { error: { code: 'API_UNAVAILABLE', message: 'The server could not restore your session. Try again.' } });
  }
  const body = await readBackendBody(upstream);
  if (!upstream.ok) {
    return authJson(upstream.status, body, { 'Set-Cookie': clearRefreshCookie() });
  }

  const nextToken = body.refreshToken;
  if (typeof nextToken !== 'string' || typeof body.accessToken !== 'string') {
    return authJson(502, { error: { code: 'INVALID_AUTH_RESPONSE', message: 'The server returned an incomplete session response.' } });
  }
  const safeBody = { ...body };
  delete safeBody.refreshToken;
  return authJson(upstream.status, safeBody, { 'Set-Cookie': refreshCookie(nextToken) });
}

export async function handleLogout(request: Request) {
  const csrf = csrfFailure(request);
  if (csrf) return authJson(403, { error: { code: 'CSRF_REJECTED', message: csrf } });
  const token = readRefreshCookie(request);
  if (!token) {
    return Response.json({ revoked: true }, { status: 200, headers: noStoreHeaders({ 'Set-Cookie': clearRefreshCookie() }) });
  }
  try {
    const upstream = await callBackendAuth('logout', { refreshToken: token });
    if (upstream.ok) {
      return Response.json({ revoked: true }, { status: 200, headers: noStoreHeaders({ 'Set-Cookie': clearRefreshCookie() }) });
    }
    return authJson(502, { revoked: false, error: { code: 'LOGOUT_UNCONFIRMED', message: 'You have been signed out here, but the server-side logout could not be confirmed.' } }, { 'Set-Cookie': clearRefreshCookie() });
  } catch {
    return authJson(502, { revoked: false, error: { code: 'LOGOUT_UNCONFIRMED', message: 'You have been signed out here, but the server-side logout could not be confirmed.' } }, { 'Set-Cookie': clearRefreshCookie() });
  }
}
