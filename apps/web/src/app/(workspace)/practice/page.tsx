import { ProtectedRoute } from '@/components/auth/protected-route';
import { PracticeScreen } from '@/features/workspace/workspace-screens';

export const metadata = { title: 'Practice | KANORA' };

export default function PracticePage() {
  return <ProtectedRoute><PracticeScreen /></ProtectedRoute>;
}
