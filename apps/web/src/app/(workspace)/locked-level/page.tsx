import { LockKeyhole } from 'lucide-react';

import { WorkspacePage } from '@/components/layout/workspace-page';
import { ProtectedRoute } from '@/components/auth/protected-route';

export const metadata = { title: 'Level access | KANORA' };

export default function LockedLevelPage() {
  return <ProtectedRoute>
    <WorkspacePage
      eyebrow="Your next step"
      title="Level access"
      description="KANORA will guide you through each learning level as your skills grow."
      icon={<LockKeyhole aria-hidden="true" />}
      stateTitle="Server-checked level access is not connected yet"
      stateDescription="This page is a route shell only. It does not claim that a particular level is locked or unlocked; server-validated progression will be added in a later approved phase."
    />
  </ProtectedRoute>;
}
