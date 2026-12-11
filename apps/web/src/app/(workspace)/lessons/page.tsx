import { ProtectedRoute } from '@/components/auth/protected-route';
import { LessonsScreen } from '@/features/workspace/workspace-screens';

export const metadata = { title: 'Lessons | KANORA' };

export default function LessonsPage() {
  return <ProtectedRoute><LessonsScreen /></ProtectedRoute>;
}
