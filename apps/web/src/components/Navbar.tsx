'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from './ThemeProvider';

const NAV_LINKS = [
  { href: '/products', label: 'Products' },
  { href: '/community', label: 'Community' },
  { href: '/marketplace', label: 'Marketplace' },
  { href: '/developers', label: 'Developers' },
  { href: '/docs', label: 'Resources' },
  { href: '/downloads', label: 'Downloads' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/support', label: 'Support' }
];

export function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 text-[var(--fg-strong)]">
          <svg viewBox="0 0 128 128" className="h-7 w-7" fill="none" aria-hidden="true">
            <path
              fill="currentColor"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M64 12 C102 12 116 26 116 64 C116 102 102 116 64 116 C26 116 12 102 12 64 C12 26 26 12 64 12 Z M34 40 H43.5 L48 52.5 L52.5 40 H62 L52.8 64 L62 88 H52.5 L48 75.5 L43.5 88 H34 L43.2 64 L34 40 Z M68 40 H94 V48.5 H76.5 V60 H89 V68.5 H76.5 V88 H68 V40 Z"
            />
          </svg>
          <span className="text-base font-semibold tracking-tight">XForge</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-strong)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={toggle}
            aria-label="Toggle color theme"
            className="rounded-full border border-[var(--border)] p-2 text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-strong)]"
          >
            {theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
          </button>
          <Link
            href="/auth/sign-in"
            className="text-xs font-medium text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-strong)]"
          >
            Sign In
          </Link>
          <Link
            href="/auth/get-started"
            className="rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-85"
          >
            Get Started
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggle}
            aria-label="Toggle color theme"
            className="rounded-full border border-[var(--border)] p-2 text-[var(--fg-secondary)]"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="rounded-lg border border-[var(--border)] p-2 text-[var(--fg-strong)]"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[var(--border)] bg-[var(--bg)] px-4 py-4 lg:hidden">
          <div className="grid grid-cols-2 gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm text-[var(--fg-secondary)] hover:bg-[var(--surface)]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 flex gap-3 border-t border-[var(--border)] pt-4">
            <Link
              href="/auth/sign-in"
              onClick={() => setOpen(false)}
              className="flex-1 rounded-full border border-[var(--border)] py-2 text-center text-xs font-medium"
            >
              Sign In
            </Link>
            <Link
              href="/auth/get-started"
              onClick={() => setOpen(false)}
              className="flex-1 rounded-full bg-[var(--accent)] py-2 text-center text-xs font-medium text-[var(--accent-fg)]"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
