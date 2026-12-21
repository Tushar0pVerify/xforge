import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Contact & Legal Intake"
        title="Direct channels for support, security, and rights holders."
        description="Dedicated routing for technical inquiries, responsible security disclosures, game publishers, and intellectual property complaints."
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border)] p-6">
          <h2 className="text-base font-semibold text-[var(--fg-strong)]">General &amp; Support</h2>
          <p className="mt-2 text-sm text-[var(--fg-secondary)]">
            Account assistance, bug reports, and product questions via XForge Support.
          </p>
          <p className="mt-4 font-mono text-xs text-[var(--fg-muted)]">support@xforge.dev (placeholder)</p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] p-6">
          <h2 className="text-base font-semibold text-[var(--fg-strong)]">Publishers &amp; IP Owners</h2>
          <p className="mt-2 text-sm text-[var(--fg-secondary)]">
            Copyright takedowns, trademark inquiries, and publisher compliance reviews.
          </p>
          <p className="mt-4 font-mono text-xs text-[var(--fg-muted)]">legal@xforge.dev (placeholder)</p>
          <Link href="/legal/copyright-complaint-policy" className="mt-2 inline-block text-xs underline">
            Copyright Complaint Policy →
          </Link>
        </div>
        <div className="rounded-2xl border border-[var(--border)] p-6">
          <h2 className="text-base font-semibold text-[var(--fg-strong)]">Security Disclosures</h2>
          <p className="mt-2 text-sm text-[var(--fg-secondary)]">
            Coordinated vulnerability reporting under our Responsible Disclosure Policy.
          </p>
          <p className="mt-4 font-mono text-xs text-[var(--fg-muted)]">security@xforge.dev (placeholder)</p>
        </div>
      </div>
    </div>
  );
}
