import { Home as HomeIcon } from 'lucide-react';

import { WorkspacePage } from '@/components/layout/workspace-page';

export const metadata = { title: 'Home | KANORA' };

export default function LearningHomePage() {
  return (
    <WorkspacePage
      eyebrow="Your learning space"
      title="Home"
      description="A calm place to continue building your Japanese, one small step at a time."
      icon={<HomeIcon aria-hidden="true" />}
      stateTitle="Your learning home is ready"
      stateDescription="Open Lessons to explore the available N5 learning path, or Characters to browse the web study area as it becomes available. Your saved progress will appear here when web learning progress is connected."
    />
  );
}
