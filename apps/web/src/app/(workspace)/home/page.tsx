import { ProtectedRoute } from '@/components/auth/protected-route';
import { HomeScreen } from '@/features/workspace/workspace-screens';

export const metadata = { title: 'Home | KANORA' };

export default function LearningHomePage() {
  return <ProtectedRoute><HomeScreen /></ProtectedRoute>;
}
