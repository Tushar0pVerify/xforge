'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function GetStartedPage() {
  const [agreed, setAgreed] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;
    setMessage(
      `Consent preview recorded (${new Date().toISOString()}, Terms 0.9-draft & Independence Disclaimer 1.0-draft). Live XForge ID registration connects in Phase 4.`
    );
  };

  return (
    <div className="mx-auto max-w-md px-4 py-20 sm:px-6">
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-8">
        <p className="text-xs font-mono uppercase tracking-widest text-[var(--fg-muted)]">XForge ID</p>
        <h1 className="mt-2 text-2xl font-semibold text-[var(--fg-strong)]">Create your XForge ID</h1>
        <p className="mt-1 text-xs text-[var(--fg-secondary)]">
          Automation is optional—your account grants immediate access to Hub, Docs, and Basic tools.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="email"
            required
            placeholder="you@example.com"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--fg-strong)]"
          />
          <label className="flex items-start gap-2.5 text-xs text-[var(--fg-secondary)]">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5" />
            <span>
              I acknowledge XForge is an independent platform (not publisher-affiliated) and accept the draft{' '}
              <Link href="/legal/terms-of-service" className="underline">
                Terms
              </Link>{' '}
              and{' '}
              <Link href="/legal/privacy-policy" className="underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          <button
            type="submit"
            disabled={!agreed}
            className="w-full rounded-full bg-[var(--accent)] py-2.5 text-xs font-medium text-[var(--accent-fg)] disabled:opacity-40"
          >
            Create XForge ID
          </button>
        </form>

        {message && (
          <p className="mt-4 rounded-xl bg-[var(--surface)] p-3 text-xs text-[var(--fg-secondary)]">{message}</p>
        )}
      </div>
    </div>
  );
}
