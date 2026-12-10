'use client';

export type AuthUser = { id: string; name: string; email: string };
export type AuthSession = { user: AuthUser; accessToken: string };
type SessionListener = () => void;

let accessToken: string | null = null;
let currentUser: AuthUser | null = null;
let generation = 0;
let snapshot: { user: AuthUser | null; accessToken: string | null } = { user: currentUser, accessToken };
let refreshInFlight: Promise<AuthSession | null> | null = null;
const listeners = new Set<SessionListener>();
const channel = typeof window !== 'undefined' && 'BroadcastChannel' in window
  ? new BroadcastChannel('kanora-auth-state')
  : null;

function publish() {
  listeners.forEach((listener) => listener());
}

function broadcast(type: 'changed' | 'signed-out') {
  channel?.postMessage({ type });
}

export function subscribeSession(listener: SessionListener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSessionSnapshot() {
  return snapshot;
}

export function getAccessToken() {
  return accessToken;
}

function acceptSession(session: AuthSession, announce = true) {
  generation += 1;
  accessToken = session.accessToken;
  currentUser = session.user;
  snapshot = { user: currentUser, accessToken };
  publish();
  if (announce) broadcast('changed');
}

export function clearSession(announce = true) {
  generation += 1;
  accessToken = null;
  currentUser = null;
  snapshot = { user: currentUser, accessToken };
  publish();
  if (announce) broadcast('signed-out');
}

function requestHeaders() {
  return { Accept: 'application/json', 'Content-Type': 'application/json', 'X-Kanora-Request': '1' };
}

async function performRefresh() {
  const startedAtGeneration = generation;
  const response = await fetch('/api/auth/refresh', {
    method: 'POST',
    credentials: 'same-origin',
    headers: requestHeaders(),
    body: '{}',
    cache: 'no-store',
  });
  if (startedAtGeneration !== generation) return snapshot.user ? { user: snapshot.user, accessToken: snapshot.accessToken! } : null;
  if (response.status === 401) {
    clearSession();
    return null;
  }
  if (!response.ok) throw new Error('Your session could not be restored. Check the connection and try again.');
  const session = await response.json() as AuthSession;
  if (!session.accessToken || !session.user) throw new Error('The server returned an incomplete session response.');
  acceptSession(session, false);
  return session;
}

async function withCrossTabLock() {
  if (typeof navigator !== 'undefined' && navigator.locks?.request) {
    return navigator.locks.request('kanora-session-refresh', { mode: 'exclusive' }, performRefresh);
  }
  return performRefresh();
}

export function refreshSession() {
  if (!refreshInFlight) {
    refreshInFlight = withCrossTabLock().finally(() => { refreshInFlight = null; });
  }
  return refreshInFlight;
}

export async function submitCredentials(kind: 'login' | 'register', input: Record<string, string>) {
  const response = await fetch(`/api/auth/${kind}`, {
    method: 'POST',
    credentials: 'same-origin',
    headers: requestHeaders(),
    body: JSON.stringify(input),
    cache: 'no-store',
  });
  const body = await response.json() as AuthSession & { error?: { message?: string } };
  if (!response.ok) throw new Error(body.error?.message ?? 'Please check your details and try again.');
  if (!body.accessToken || !body.user) throw new Error('The server returned an incomplete sign-in response.');
  acceptSession(body);
  return body;
}

export async function logoutSession() {
  let confirmation = true;
  try {
    const response = await fetch('/api/auth/refresh', {
      method: 'DELETE',
      credentials: 'same-origin',
      headers: requestHeaders(),
      body: '{}',
      cache: 'no-store',
    });
    if (!response.ok) confirmation = false;
  } catch {
    confirmation = false;
  } finally {
    clearSession();
  }
  return confirmation;
}

if (channel) {
  channel.addEventListener('message', (event: MessageEvent<{ type?: string }>) => {
    if (event.data?.type === 'signed-out') clearSession(false);
    if (event.data?.type === 'changed') {
      // Access tokens remain tab-local; other tabs restore through the shared cookie.
      void refreshSession().catch(() => publish());
    }
  });
}
