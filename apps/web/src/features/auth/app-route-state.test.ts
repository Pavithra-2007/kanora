import { describe, expect, it } from 'vitest';

import { getLoginRedirect, getRouteDecision } from './app-route-state';
import { getPostAuthDestination } from './redirect';

describe('authenticated app route decisions', () => {
  it('shows a loading state during session restore for every route', () => {
    expect(getRouteDecision('restoring', '/')).toBe('loading');
    expect(getRouteDecision('restoring', '/lessons')).toBe('loading');
  });

  it('shows the landing and auth pages only to signed-out visitors', () => {
    expect(getRouteDecision('signed-out', '/')).toBe('show-public');
    expect(getRouteDecision('signed-out', '/login')).toBe('show-public');
    expect(getRouteDecision('signed-out', '/register')).toBe('show-public');
    expect(getRouteDecision('signed-out', '/characters')).toBe('redirect-login');
  });

  it('redirects signed-in visitors away from landing and auth pages to Home', () => {
    expect(getRouteDecision('signed-in', '/')).toBe('redirect-home');
    expect(getRouteDecision('signed-in', '/login')).toBe('redirect-home');
    expect(getRouteDecision('signed-in', '/register')).toBe('redirect-home');
    expect(getRouteDecision('signed-in', '/home')).toBe('show-authenticated');
  });

  it('preserves the requested protected URL when redirecting to login', () => {
    expect(getLoginRedirect('/characters', '?script=hiragana')).toBe('/login?next=%2Fcharacters%3Fscript%3Dhiragana');
  });

  it('sends successful sign-in to Home unless a safe requested route exists', () => {
    expect(getPostAuthDestination(null)).toBe('/home');
    expect(getPostAuthDestination('/')).toBe('/home');
    expect(getPostAuthDestination('/characters?script=hiragana')).toBe('/characters?script=hiragana');
    expect(getPostAuthDestination('//outside.example')).toBe('/home');
  });

  it('renders public auth forms after a restore network failure, but retries elsewhere', () => {
    expect(getRouteDecision('retry', '/login')).toBe('show-public');
    expect(getRouteDecision('retry', '/register')).toBe('show-public');
    expect(getRouteDecision('retry', '/')).toBe('show-public');
    expect(getRouteDecision('retry', '/profile')).toBe('retry');
  });

  it('keeps a failed restore from replacing the landing page with an error', () => {
    expect(getRouteDecision('retry', '/')).toBe('show-public');
  });
});
