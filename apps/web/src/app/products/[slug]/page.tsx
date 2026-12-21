import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PRODUCTS } from '@/data/products';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <Link href="/products" className="text-xs font-medium text-[var(--fg-muted)] hover:text-[var(--fg-strong)]">
        ← All Products
      </Link>

      <div className="mt-6 flex items-center gap-4">
        <img src={product.icon} alt={product.name} className="h-16 w-16" />
        <div>
          <span className="text-xs font-medium uppercase tracking-widest text-[var(--fg-muted)]">
            {product.category} · {product.tier}
          </span>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--fg-strong)]">{product.name}</h1>
        </div>
      </div>

      <p className="mt-6 text-lg leading-relaxed text-[var(--fg-secondary)]">{product.summary}</p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border)] p-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-strong)]">Capabilities</h2>
          <ul className="mt-3 space-y-2 text-xs text-[var(--fg-secondary)]">
            {product.capabilities.map((c) => (
              <li key={c}>• {c}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-[var(--border)] p-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-strong)]">Permissions</h2>
          <ul className="mt-3 space-y-2 text-xs text-[var(--fg-secondary)]">
            {product.permissions.map((p) => (
              <li key={p}>• {p}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-[var(--border)] p-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-strong)]">Limitations</h2>
          <ul className="mt-3 space-y-2 text-xs text-[var(--fg-secondary)]">
            {product.limitations.map((l) => (
              <li key={l}>• {l}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/downloads"
          className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-medium text-[var(--accent-fg)]"
        >
          View Downloads &amp; Disclosures
        </Link>
        <Link
          href="/docs"
          className="rounded-full border border-[var(--border)] px-5 py-2.5 text-xs font-medium text-[var(--fg-strong)]"
        >
          Read Documentation
        </Link>
      </div>
    </div>
  );
}
