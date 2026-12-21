'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { COMMUNITY_CATEGORIES } from '@/data/ecosystem';

export default function CommunityPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <div>
      <PageHeader
        eyebrow="XForge Hub"
        title="One unified community for builders, players, and researchers."
        description="Discuss technology, gaming, AI, software development, and configurations in one neutral hub—no mandatory automation required."
      />

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div>
            <h2 className="text-base font-semibold text-[var(--fg-strong)]">GitHub Community Discussions</h2>
            <p className="mt-1 text-xs text-[var(--fg-secondary)]">
              Public community threads, bug reports, and feature proposals are live in the XForge GitHub community repo.
            </p>
          </div>
          <a
            href="https://github.com/Tushar0pVerify/xforge-community/discussions"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-medium text-[var(--accent-fg)]"
          >
            Open GitHub Discussions
          </a>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
            Unified Categories ({COMMUNITY_CATEGORIES.length})
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {['All', ...COMMUNITY_CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                  activeCategory === cat
                    ? 'bg-[var(--accent)] text-[var(--accent-fg)] border-transparent'
                    : 'border-[var(--border)] text-[var(--fg-secondary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border)] p-6">
          <p className="text-xs font-mono text-[var(--fg-muted)]">SELECTED CHANNEL: {activeCategory}</p>
          <p className="mt-2 text-sm text-[var(--fg-secondary)]">
            Live threaded feeds, reactions, direct messages, polls, badges, and moderation workflows will connect to the
            PostgreSQL + WebSockets backend in Phase 5. Community participation strictly prohibits malware, credential
            theft, unauthorized account access, and harassment.
          </p>
          <Link href="/legal/community-guidelines" className="mt-4 inline-block text-xs font-medium underline">
            Read Community Guidelines →
          </Link>
        </div>
      </div>
    </div>
  );
}
