import { UserRound } from 'lucide-react';

import { WorkspacePage } from '@/components/layout/workspace-page';
import { ProtectedRoute } from '@/components/auth/protected-route';

export const metadata = { title: 'Profile | KANORA' };

export default function ProfilePage() {
  return <ProtectedRoute>
    <WorkspacePage
      eyebrow="Your learning space"
      title="Profile"
      description="Keep your learning preferences and progress together in one place."
      icon={<UserRound aria-hidden="true" />}
      stateTitle="No web profile data is available yet"
      stateDescription="The current web app has no sign-in flow or server-saved learning progress. Profile details will appear after web authentication and progress storage are approved and connected."
    />
  </ProtectedRoute>;
}
