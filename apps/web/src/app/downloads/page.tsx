'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, Copy, Download, ShieldAlert } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { RELEASES, ReleaseItem } from '@/data/ecosystem';

export default function DownloadsPage() {
  const [os, setOs] = useState<'All' | 'Windows' | 'macOS' | 'Linux'>('All');
  const [channel, setChannel] = useState<'All' | 'Stable' | 'Beta'>('All');
  const [copiedSha, setCopiedSha] = useState<string | null>(null);
  const [selected, setSelected] = useState<ReleaseItem | null>(null);
  const [consentChecked, setConsentChecked] = useState(false);
  const [consentLogged, setConsentLogged] = useState<string | null>(null);

  const filtered = RELEASES.filter(
    (r) => (os === 'All' || r.os === os) && (channel === 'All' || r.channel === channel)
  );

  const copyChecksum = async (sha: string) => {
    await navigator.clipboard?.writeText(sha);
    setCopiedSha(sha);
    setTimeout(() => setCopiedSha(null), 1500);
  };

  const confirmConsent = () => {
    if (!selected || !consentChecked) return;
    setConsentLogged(
      `Consent acknowledged for ${selected.filename} (Disclosure v0.9-draft at ${new Date().toISOString()}). Binary distribution pipeline connects in Phase 9.`
    );
    setSelected(null);
    setConsentChecked(false);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Software Distribution"
        title="Verified releases with explicit disclosures."
        description="Every XForge build lists its operating system target, permissions, limitations, and SHA-256 checksum. Software downloads require reviewing the risk disclosure first."
      />

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(['All', 'Windows', 'macOS', 'Linux'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setOs(item)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium border ${
                  os === item
                    ? 'bg-[var(--accent)] text-[var(--accent-fg)] border-transparent'
                    : 'border-[var(--border)] text-[var(--fg-secondary)]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            {(['All', 'Stable', 'Beta'] as const).map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setChannel(ch)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium border ${
                  channel === ch
                    ? 'bg-[var(--accent)] text-[var(--accent-fg)] border-transparent'
                    : 'border-[var(--border)] text-[var(--fg-secondary)]'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
        </div>

        {consentLogged && (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-xs text-[var(--fg-strong)]">
            {consentLogged}
          </div>
        )}

        <div className="space-y-4">
          {filtered.map((rel) => (
            <div
              key={`${rel.filename}-${rel.channel}`}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[var(--fg-muted)]">
                    <span className="font-mono">v{rel.version}</span>
                    <span>·</span>
                    <span>{rel.channel}</span>
                    <span>·</span>
                    <span>{rel.os}</span>
                    <span>·</span>
                    <span>{rel.date}</span>
                  </div>
                  <h2 className="mt-1 text-lg font-semibold text-[var(--fg-strong)]">{rel.filename}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelected(rel);
                    setConsentChecked(false);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-medium text-[var(--accent-fg)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Review &amp; Download ({rel.size})
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl bg-[var(--surface)] px-3 py-2 text-xs">
                <span className="font-medium text-[var(--fg-muted)]">SHA-256:</span>
                <code className="break-all font-mono text-[var(--fg-secondary)]">{rel.sha256}</code>
                <button
                  type="button"
                  onClick={() => copyChecksum(rel.sha256)}
                  className="ml-auto inline-flex items-center gap-1 text-[var(--fg-strong)]"
                >
                  {copiedSha === rel.sha256 ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedSha === rel.sha256 ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="mt-4 grid gap-4 text-xs text-[var(--fg-secondary)] md:grid-cols-3">
                <div>
                  <p className="font-semibold text-[var(--fg-strong)]">Release Notes</p>
                  <ul className="mt-1 space-y-1">{rel.notes.map((n) => <li key={n}>• {n}</li>)}</ul>
                </div>
                <div>
                  <p className="font-semibold text-[var(--fg-strong)]">Permissions</p>
                  <ul className="mt-1 space-y-1">{rel.permissions.map((p) => <li key={p}>• {p}</li>)}</ul>
                </div>
                <div>
                  <p className="font-semibold text-[var(--fg-strong)]">Known Limitations</p>
                  <ul className="mt-1 space-y-1">{rel.limitations.map((l) => <li key={l}>• {l}</li>)}</ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Informed Consent Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 shadow-xl">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--fg-strong)]">
              <ShieldAlert className="h-4 w-4" />
              Software Risk &amp; Responsibility Disclosure
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[var(--fg-secondary)]">
              You are preparing to download <strong>{selected.filename}</strong>. XForge is an independent software
              platform and is not affiliated with or endorsed by any third-party game publisher. Third-party services
              maintain their own terms, and certain tool uses may result in account restrictions or suspension. No
              guarantee against enforcement is provided.
            </p>
            <label className="mt-4 flex items-start gap-2.5 text-xs text-[var(--fg-strong)]">
              <input
                type="checkbox"
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
                className="mt-0.5"
              />
              <span>
                I understand XForge is independent, I have authorization for any system I connect, and I have reviewed
                the{' '}
                <Link href="/legal/software-risk-disclosure" className="underline">
                  Software Risk Disclosure
                </Link>
                .
              </span>
            </label>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-full border border-[var(--border)] px-4 py-2 text-xs font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!consentChecked}
                onClick={confirmConsent}
                className="rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[var(--accent-fg)] disabled:opacity-40"
              >
                Confirm &amp; Acknowledge
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
