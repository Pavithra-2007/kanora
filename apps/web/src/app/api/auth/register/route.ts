import { handleCredentialAuth } from '@/features/auth/auth-route';

export const dynamic = 'force-dynamic';
export const POST = (request: Request) => handleCredentialAuth(request, 'register');
