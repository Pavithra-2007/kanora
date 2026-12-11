import { ProtectedRoute } from '@/components/auth/protected-route';
import { ProfileScreen } from '@/features/workspace/workspace-screens';

export const metadata = { title: 'Profile | KANORA' };

export default function ProfilePage() {
  return <ProtectedRoute><ProfileScreen /></ProtectedRoute>;
}
