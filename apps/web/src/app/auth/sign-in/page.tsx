'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('XForge ID authentication endpoints (Email, Passkeys, Google, GitHub, Discord, 2FA) wire up in Phase 4.');
  };

  return (
    <div className="mx-auto max-w-md px-4 py-20 sm:px-6">
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-8">
        <p className="text-xs font-mono uppercase tracking-widest text-[var(--fg-muted)]">XForge ID</p>
        <h1 className="mt-2 text-2xl font-semibold text-[var(--fg-strong)]">Sign in to XForge</h1>
        <p className="mt-1 text-xs text-[var(--fg-secondary)]">One unified identity across all products and Hub.</p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-[var(--fg-strong)]">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--fg-strong)]"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-[var(--accent)] py-2.5 text-xs font-medium text-[var(--accent-fg)]"
          >
            Continue with Email
          </button>
        </form>

        {status && <p className="mt-4 rounded-xl bg-[var(--surface)] p-3 text-xs text-[var(--fg-secondary)]">{status}</p>}

        <p className="mt-6 text-center text-xs text-[var(--fg-muted)]">
          New to XForge?{' '}
          <Link href="/auth/get-started" className="font-medium text-[var(--fg-strong)] underline">
            Create an XForge ID
          </Link>
        </p>
      </div>
    </div>
  );
}
