import { getBackendApiUrl } from '@/lib/env';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

type RouteContext = { params: Promise<{ path: string[] }> };

async function forward(request: Request, context: RouteContext) {
  const { path } = await context.params;
  const safeSegments = path.length > 0 && path.every((part) => /^[a-zA-Z0-9_-]+$/.test(part));
  const allowed = (path[0] === 'lessons' && (path.length === 1 || path.length === 2) && request.method === 'GET')
    || (path.length === 2 && path[0] === 'sensei' && path[1] === 'chat' && request.method === 'POST');
  if (!safeSegments || !allowed) return Response.json({ error: { code: 'NOT_FOUND', message: 'This API route was not found.' } }, { status: 404, headers: { 'Cache-Control': 'no-store' } });

  const target = `${getBackendApiUrl()}/${path.join('/')}${new URL(request.url).search}`;
  const headers = new Headers({ Accept: request.headers.get('accept') ?? 'application/json' });
  const authorization = request.headers.get('authorization');
  if (authorization?.startsWith('Bearer ')) headers.set('Authorization', authorization);
  if (request.method !== 'GET') headers.set('Content-Type', request.headers.get('content-type') ?? 'application/json');

  try {
    const upstream = await fetch(target, {
      method: request.method,
      headers,
      body: request.method === 'GET' ? undefined : await request.arrayBuffer(),
      cache: 'no-store',
    });
    const responseHeaders = new Headers({ 'Cache-Control': 'no-store' });
    const contentType = upstream.headers.get('content-type');
    if (contentType) responseHeaders.set('Content-Type', contentType);
    return new Response(upstream.body, { status: upstream.status, headers: responseHeaders });
  } catch {
    return Response.json({ error: { code: 'API_UNAVAILABLE', message: 'KANORA could not reach the server. Check the connection and try again.' } }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
}

export const GET = forward;
export const POST = forward;
