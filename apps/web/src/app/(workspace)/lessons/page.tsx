import { BookOpen } from 'lucide-react';

import { WorkspacePage } from '@/components/layout/workspace-page';
import { ProtectedRoute } from '@/components/auth/protected-route';

export const metadata = { title: 'Lessons | KANORA' };

export default function LessonsPage() {
  return <ProtectedRoute>
    <WorkspacePage
      eyebrow="Learn at your pace"
      title="Lessons"
      description="Build your Japanese foundations one clear step at a time."
      icon={<BookOpen aria-hidden="true" />}
      stateTitle="Lesson content is not connected yet"
      stateDescription="The N5 lessons are stored by the KANORA API. This web page will show them after the lesson and progress integration phases; it does not display placeholder lessons."
    />
  </ProtectedRoute>;
}
