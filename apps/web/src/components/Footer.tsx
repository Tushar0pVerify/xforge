import Link from 'next/link';
import { DisclaimerBanner } from './DisclaimerBanner';

const FOOTER_GROUPS = [
  {
    title: 'Ecosystem',
    links: [
      { href: '/products', label: 'All Products' },
      { href: '/products/studio', label: 'XForge Studio' },
      { href: '/products/ai', label: 'XForge AI' },
      { href: '/products/cloud', label: 'XForge Cloud' },
      { href: '/downloads', label: 'Downloads' },
      { href: '/pricing', label: 'Pricing' }
    ]
  },
  {
    title: 'Community & Market',
    links: [
      { href: '/community', label: 'XForge Hub' },
      { href: '/marketplace', label: 'Marketplace' },
      { href: '/blog', label: 'Blog' },
      { href: '/tutorials', label: 'Tutorials' },
      { href: '/roadmap', label: 'Roadmap' }
    ]
  },
  {
    title: 'Developers',
    links: [
      { href: '/developers', label: 'Developer Portal' },
      { href: '/docs', label: 'Documentation' },
      { href: '/changelog', label: 'Changelog' },
      { href: '/releases', label: 'Release Notes' },
      { href: '/status', label: 'Service Status' }
    ]
  },
  {
    title: 'Company & Trust',
    links: [
      { href: '/about', label: 'About' },
      { href: '/brand', label: 'Brand Resources' },
      { href: '/security', label: 'Security' },
      { href: '/support', label: 'Help Center' },
      { href: '/contact', label: 'Contact & IP' },
      { href: '/legal', label: 'Legal Center' }
    ]
  }
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]/50">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="col-span-2 md:col-span-1">
            <div className="text-sm font-semibold tracking-tight text-[var(--fg-strong)]">XForge</div>
            <p className="mt-2 text-xs text-[var(--fg-muted)]">Build beyond boundaries.</p>
            <p className="mt-1 text-xs text-[var(--fg-muted)]">Tools. Technology. Community.</p>
          </div>
          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-strong)]">
                {group.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {group.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-xs text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-strong)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <DisclaimerBanner />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--fg-muted)]">
          <span>© {new Date().getFullYear()} XForge. Independent software &amp; community platform.</span>
          <div className="flex gap-4">
            <Link href="/legal/terms-of-service" className="hover:text-[var(--fg-strong)]">
              Terms (Draft)
            </Link>
            <Link href="/legal/privacy-policy" className="hover:text-[var(--fg-strong)]">
              Privacy (Draft)
            </Link>
            <Link href="/legal/independent-platform-disclaimer" className="hover:text-[var(--fg-strong)]">
              Independence
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
