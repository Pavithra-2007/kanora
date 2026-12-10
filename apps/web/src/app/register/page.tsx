import { AuthForm } from '@/features/auth/auth-form';

export const metadata = { title: 'Create account | KANORA' };

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const params = await searchParams;
  return <AuthForm kind="register" nextPath={params.next ?? null} />;
}
