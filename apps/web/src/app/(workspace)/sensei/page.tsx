import { ProtectedRoute } from '@/components/auth/protected-route';
import { SenseiScreen } from '@/features/workspace/workspace-screens';

export const metadata = { title: 'Sakura Sensei | KANORA' };

export default function SenseiPage() {
  return <ProtectedRoute><SenseiScreen /></ProtectedRoute>;
}
