import { Pencil } from 'lucide-react';

import { WorkspacePage } from '@/components/layout/workspace-page';
import { ProtectedRoute } from '@/components/auth/protected-route';

export const metadata = { title: 'Practice | KANORA' };

export default function PracticePage() {
  return <ProtectedRoute>
    <WorkspacePage
      eyebrow="Review and grow"
      title="Practice"
      description="Revisit what you have learned and build confidence through practice."
      icon={<Pencil aria-hidden="true" />}
      stateTitle="Practice history is not available on web yet"
      stateDescription="Practice activities will be generated from completed lessons and saved attempts after those features are connected. No sample scores or activity are shown here."
    />
  </ProtectedRoute>;
}
