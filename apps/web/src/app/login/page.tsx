import { AuthForm } from '@/features/auth/auth-form';

export const metadata = { title: 'Sign in | KANORA' };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const params = await searchParams;
  return <AuthForm kind="login" nextPath={params.next ?? null} />;
}
