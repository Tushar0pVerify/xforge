import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LEGAL_DOCS, LEGAL_DRAFT_NOTICE } from '@/data/legal';

export function generateStaticParams() {
  return LEGAL_DOCS.map((d) => ({ slug: d.slug }));
}

export default async function LegalDocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = LEGAL_DOCS.find((d) => d.slug === slug);
  if (!doc) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <Link href="/legal" className="text-xs font-medium text-[var(--fg-muted)] hover:text-[var(--fg-strong)]">
        ← Legal Center
      </Link>
      <div className="mt-6">
        <span className="font-mono text-xs text-[var(--fg-muted)]">
          {doc.category} · Version {doc.version}
        </span>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--fg-strong)]">{doc.title}</h1>
      </div>

      <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-xs text-[var(--fg-strong)]">
        {LEGAL_DRAFT_NOTICE}
      </div>

      <p className="mt-6 text-base leading-relaxed text-[var(--fg-secondary)]">{doc.summary}</p>

      <ul className="mt-6 space-y-3 border-t border-[var(--border)] pt-6 text-sm leading-relaxed text-[var(--fg-secondary)]">
        {doc.clauses.map((c) => (
          <li key={c}>• {c}</li>
        ))}
      </ul>
    </div>
  );
}
