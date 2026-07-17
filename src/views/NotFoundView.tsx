// ─────────────────────────────────────────────────────────────
// NotFoundView — 404 page for unmatched routes
// ─────────────────────────────────────────────────────────────

import PageShell from '../components/layout/PageShell'

export default function NotFoundView() {
  return (
    <PageShell label="404" title="Page Not Found">
      <p style={{ color: 'var(--color-ink-muted)', marginBottom: 'var(--space-6)' }}>
        The page you're looking for doesn't exist or has been moved.
      </p>

    </PageShell>
  )
}
