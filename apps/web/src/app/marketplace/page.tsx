import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { MARKETPLACE_ITEMS } from '@/data/ecosystem';

export default function MarketplacePage() {
  return (
    <div>
      <PageHeader
        eyebrow="XForge Market"
        title="Templates, themes, and scanned integrations."
        description="Every downloadable template, workflow, and plugin undergoes automated manifest scanning, compatibility checks, and permission review before listing."
      />
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-14 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2">
          {MARKETPLACE_ITEMS.map((item) => (
            <div key={item.id} className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6">
              <div className="flex items-center justify-between text-xs text-[var(--fg-muted)]">
                <span>{item.type}</span>
                <span className="inline-flex items-center gap-1 text-[var(--fg-strong)]">
                  <ShieldCheck className="h-3.5 w-3.5" /> Scanned
                </span>
              </div>
              <h2 className="mt-3 text-lg font-semibold text-[var(--fg-strong)]">{item.name}</h2>
              <p className="mt-2 text-sm text-[var(--fg-secondary)]">{item.summary}</p>
              <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-4 text-xs text-[var(--fg-muted)]">
                <span>By {item.author}</span>
                <span>{item.compatibility}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-xs text-[var(--fg-secondary)]">
          Marketplace publishing, creator ratings, and automated security pipelines connect in Phase 10. Review{' '}
          <Link href="/legal/marketplace-terms" className="underline">
            Marketplace Terms (Draft)
          </Link>
          .
        </div>
      </div>
    </div>
  );
}
