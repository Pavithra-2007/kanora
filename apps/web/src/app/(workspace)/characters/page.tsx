import { Languages } from 'lucide-react';

import { WorkspacePage } from '@/components/layout/workspace-page';
import { ProtectedRoute } from '@/components/auth/protected-route';

export const metadata = { title: 'Characters | KANORA' };

export default function CharactersPage() {
  return <ProtectedRoute>
    <WorkspacePage
      eyebrow="Writing systems"
      title="Characters"
      description="Explore Japanese kana and kanji with clear readings and writing guides."
      icon={<Languages aria-hidden="true" />}
      stateTitle="Character study is being prepared for web"
      stateDescription="The existing character data remains in the mobile app. The web character catalog and stroke assets will be added in the approved content phase."
    />
  </ProtectedRoute>;
}
