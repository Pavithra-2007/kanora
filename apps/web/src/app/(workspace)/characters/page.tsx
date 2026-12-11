import { ProtectedRoute } from '@/components/auth/protected-route';
import { CharactersScreen } from '@/features/workspace/workspace-screens';

export const metadata = { title: 'Characters | KANORA' };

export default function CharactersPage() {
  return <ProtectedRoute><CharactersScreen /></ProtectedRoute>;
}
