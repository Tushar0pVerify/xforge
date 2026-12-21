import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { PRODUCTS } from '@/data/products';

const CATEGORIES = Array.from(new Set(PRODUCTS.map((p) => p.category)));

export default function ProductsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Product Ecosystem"
        title="Twelve modular tools sharing one monochrome architecture."
        description="Every XForge product uses the same XForge ID account, consistent permission disclosures, and independent platform standards."
      />
      <div className="mx-auto max-w-6xl space-y-14 px-4 py-14 sm:px-6">
        {CATEGORIES.map((category) => (
          <section key={category}>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--fg-muted)]">{category}</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.filter((p) => p.category === category).map((product) => (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}`}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 transition-colors hover:bg-[var(--surface)]"
                >
                  <div className="flex items-center justify-between">
                    <img src={product.icon} alt={product.name} className="h-12 w-12" />
                    <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-xs text-[var(--fg-muted)]">
                      {product.tier}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[var(--fg-strong)]">{product.name}</h3>
                  <p className="mt-1 text-sm font-medium text-[var(--fg-secondary)]">{product.tagline}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--fg-muted)]">{product.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
