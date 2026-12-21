import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '@/data/products';

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-widest text-[var(--fg-muted)]">
              Tools. Technology. Community.
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[var(--fg-strong)] sm:text-6xl sm:leading-[1.05]">
              Build beyond boundaries.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[var(--fg-secondary)] sm:text-xl">
              An independent ecosystem of intelligent tools, powerful software and a connected community. Built for
              curious minds, creators and developers.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-85"
              >
                Explore XForge
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/community"
                className="inline-flex items-center rounded-full border border-[var(--border)] px-6 py-3 text-sm font-medium text-[var(--fg-strong)] transition-colors hover:bg-[var(--surface)]"
              >
                Join the Community
              </Link>
            </div>
          </div>

          {/* Minimalist monochrome architecture preview */}
          <div className="mt-16 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6">
                <p className="text-xs font-mono text-[var(--fg-muted)]">01 · ARCHITECTURE</p>
                <h2 className="mt-2 text-lg font-semibold text-[var(--fg-strong)]">Modular &amp; Multi-Game</h2>
                <p className="mt-2 text-sm text-[var(--fg-secondary)]">
                  General-purpose, plugin-driven design. No single publisher or third-party service is a mandatory
                  dependency.
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6">
                <p className="text-xs font-mono text-[var(--fg-muted)]">02 · TRANSPARENCY</p>
                <h2 className="mt-2 text-lg font-semibold text-[var(--fg-strong)]">Explicit Informed Consent</h2>
                <p className="mt-2 text-sm text-[var(--fg-secondary)]">
                  Every tool discloses its exact permissions, SHA-256 checksums, limitations, and third-party risk
                  considerations upfront.
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6">
                <p className="text-xs font-mono text-[var(--fg-muted)]">03 · COMMUNITY</p>
                <h2 className="mt-2 text-lg font-semibold text-[var(--fg-strong)]">One Unified Hub</h2>
                <p className="mt-2 text-sm text-[var(--fg-secondary)]">
                  Participate in XForge Hub, documentation, analytics, and developer tools with zero mandatory
                  automation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12-Product Ecosystem */}
      <section className="border-t border-[var(--border)] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[var(--fg-muted)]">Ecosystem</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--fg-strong)]">
                Twelve unified products. One identity.
              </h2>
            </div>
            <Link href="/products" className="text-sm font-medium text-[var(--fg-strong)] hover:underline">
              View all products →
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 transition-colors hover:bg-[var(--surface)]"
              >
                <div className="flex items-center justify-between">
                  <img src={product.icon} alt={product.name} className="h-11 w-11" />
                  <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--fg-muted)]">
                    {product.tier}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-[var(--fg-strong)]">{product.name}</h3>
                <p className="mt-1 text-sm text-[var(--fg-secondary)]">{product.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Security strip */}
      <section className="border-t border-[var(--border)] py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-2">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--fg-secondary)]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Independent &amp; Security-First
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[var(--fg-strong)]">
              Designed for clarity, user control, and accountability.
            </h2>
            <p className="text-sm leading-relaxed text-[var(--fg-secondary)]">
              XForge does not conceal software behavior, bypass anti-cheat controls, or claim publisher endorsement.
              Every release includes verifiable checksums, scoped permissions, and versioned legal disclosures.
            </p>
            <div className="flex gap-4 pt-2 text-sm font-medium">
              <Link href="/security" className="text-[var(--fg-strong)] hover:underline">
                Security Architecture →
              </Link>
              <Link href="/legal" className="text-[var(--fg-secondary)] hover:text-[var(--fg-strong)]">
                Legal Center →
              </Link>
            </div>
          </div>
          <ul className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--fg-secondary)]">
            {[
              'Single XForge ID with passkeys, 2FA, and per-device session revocation',
              'Timestamped user consent records tied to exact policy & disclosure versions',
              'SHA-256 checksums and release notes on every downloadable artifact',
              'Dedicated publisher & intellectual property complaint review workflow'
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fg-strong)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
