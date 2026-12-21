import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { LEGAL_DOCS, LEGAL_DRAFT_NOTICE } from '@/data/legal';

const CATEGORIES = Array.from(new Set(LEGAL_DOCS.map((d) => d.category)));

export default function LegalCenterPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Legal & Trust Center"
        title="Version-controlled policies and disclosures."
        description="All 25 XForge legal documents are maintained as versioned drafts requiring qualified legal review before commercial publication."
      />
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-xs font-medium text-[var(--fg-strong)]">
          {LEGAL_DRAFT_NOTICE}
        </div>

        {CATEGORIES.map((category) => (
          <section key={category}>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--fg-muted)]">{category}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {LEGAL_DOCS.filter((d) => d.category === category).map((doc) => (
                <Link
                  key={doc.slug}
                  href={`/legal/${doc.slug}`}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 transition-colors hover:bg-[var(--surface)]"
                >
                  <div className="flex items-center justify-between text-xs text-[var(--fg-muted)]">
                    <span className="font-mono">{doc.version}</span>
                    <span>Draft</span>
                  </div>
                  <h3 className="mt-2 text-sm font-semibold text-[var(--fg-strong)]">{doc.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-secondary)]">{doc.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
