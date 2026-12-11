'use client';

import { RotateCcw } from 'lucide-react';

export default function WorkspaceError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="workspace-main">
      <section aria-labelledby="workspace-error-title" className="workspace-empty" role="alert">
        <div aria-hidden="true" className="workspace-empty-icon"><RotateCcw /></div>
        <h1 className="workspace-title" id="workspace-error-title">We couldn&apos;t load this page. Please try again.</h1>
        <button className="workspace-retry" onClick={() => reset()} type="button">
          <RotateCcw aria-hidden="true" />
          Try again
        </button>
      </section>
    </main>
  );
}
