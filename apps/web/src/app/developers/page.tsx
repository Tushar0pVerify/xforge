import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';

export default function DevelopersPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Developer Portal"
        title="Build modular tools on XForge SDK."
        description="Typed TypeScript SDKs, scoped OAuth tokens, HMAC-signed webhooks, and sandboxed plugin manifests."
      />
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-14 sm:px-6">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <p className="text-xs font-mono text-[var(--fg-muted)]">EXAMPLE SDK MANIFEST (PREVIEW)</p>
          <pre className="mt-3 overflow-x-auto text-xs font-mono text-[var(--fg-strong)]">{`{
  "name": "@xforge/example-telemetry",
  "version": "1.0.0",
  "scopes": ["telemetry:read", "studio:simulate"],
  "independent": true
}`}</pre>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border)] p-6">
            <h2 className="text-base font-semibold text-[var(--fg-strong)]">Scoped Permissions</h2>
            <p className="mt-2 text-sm text-[var(--fg-secondary)]">
              Every extension declares least-privilege scopes reviewed by the user before installation.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] p-6">
            <h2 className="text-base font-semibold text-[var(--fg-strong)]">Webhook Security</h2>
            <p className="mt-2 text-sm text-[var(--fg-secondary)]">
              All outbound events carry HMAC-SHA256 signatures and replay-window timestamps.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] p-6">
            <h2 className="text-base font-semibold text-[var(--fg-strong)]">Documentation</h2>
            <p className="mt-2 text-sm text-[var(--fg-secondary)]">
              Explore architecture guides and API conventions in{' '}
              <Link href="/docs" className="underline">
                Documentation
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
