'use client';

import { RotateCcw } from 'lucide-react';

export default function WorkspaceError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="workspace-main">
      <section aria-labelledby="workspace-error-title" className="workspace-empty" role="alert">
        <div aria-hidden="true" className="workspace-empty-icon"><RotateCcw /></div>
        <h1 className="workspace-title" id="workspace-error-title">This page could not load</h1>
        <p className="workspace-description">Please try again. If the problem continues, return to Home and try later.</p>
        <button className="workspace-retry" onClick={() => reset()} type="button">
          <RotateCcw aria-hidden="true" />
          Try again
        </button>
      </section>
    </main>
  );
}
