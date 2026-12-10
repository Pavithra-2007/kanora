import { handleLogout, handleRefresh } from '@/features/auth/auth-route';

export const dynamic = 'force-dynamic';
export const POST = (request: Request) => handleRefresh(request);
export const DELETE = (request: Request) => handleLogout(request);
