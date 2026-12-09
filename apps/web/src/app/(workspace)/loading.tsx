export default function WorkspaceLoading() {
  return (
    <main aria-busy="true" aria-label="Loading page" className="workspace-main">
      <div aria-hidden="true" className="workspace-loading">
        <div className="workspace-skeleton" />
        <div className="workspace-skeleton" />
      </div>
    </main>
  );
}
