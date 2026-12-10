import { MessageCircle } from 'lucide-react';

import { WorkspacePage } from '@/components/layout/workspace-page';
import { ProtectedRoute } from '@/components/auth/protected-route';

export const metadata = { title: 'Sakura Sensei | KANORA' };

export default function SenseiPage() {
  return <ProtectedRoute>
    <WorkspacePage
      eyebrow="A gentle guide"
      title="Sakura Sensei"
      description="Get thoughtful help with Japanese words, grammar and everyday expressions."
      icon={<MessageCircle aria-hidden="true" />}
      stateTitle="Web chat is not connected yet"
      stateDescription="The existing chat endpoint requires a signed-in user. Web authentication and chat integration will be implemented in their approved phases."
    />
  </ProtectedRoute>;
}
