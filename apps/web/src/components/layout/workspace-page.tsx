import type { ReactNode } from 'react';

type WorkspacePageProps = {
  eyebrow: string;
  title: string;
  description: string;
  icon: ReactNode;
  stateTitle: string;
  stateDescription: string;
};

export function WorkspacePage({
  eyebrow,
  title,
  description,
  icon,
  stateTitle,
  stateDescription,
}: WorkspacePageProps) {
  return (
    <main className="workspace-main">
      <header className="workspace-heading">
        <p className="workspace-eyebrow">{eyebrow}</p>
        <h1 className="workspace-title">{title}</h1>
        <p className="workspace-description">{description}</p>
      </header>
      <section aria-labelledby="workspace-state-title" className="workspace-empty">
        <div aria-hidden="true" className="workspace-empty-icon">{icon}</div>
        <h2 id="workspace-state-title">{stateTitle}</h2>
        <p>{stateDescription}</p>
      </section>
    </main>
  );
}
