import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';

const TIERS = [
  {
    name: 'XForge Basic',
    price: '$0',
    period: 'forever',
    description: 'Essential local utilities, XForge Hub community access, documentation, and XForge ID.',
    features: ['XForge Basic desktop utilities', 'XForge Hub community & forums', 'Public SDK & documentation', 'Passkeys & 2FA security']
  },
  {
    name: 'XForge Pro',
    price: 'Planned',
    period: 'per month',
    description: 'Cloud sync across devices, advanced Studio workflows, extended AI quotas, and priority channels.',
    features: ['Encrypted XForge Cloud sync', 'Unlimited XForge Studio profiles', 'Extended XForge AI analysis', 'Beta & priority release channels']
  },
  {
    name: 'XForge Studio / Team',
    price: 'Planned',
    period: 'custom',
    description: 'Shared team workspaces, audit logs, organization role controls, and dedicated support.',
    features: ['Multi-seat organization RBAC', 'Private Marketplace registries', 'Audit log export', 'Dedicated support SLA']
  }
];

export default function PricingPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Pricing"
        title="Free to start. Transparent by design."
        description="Community participation, core utilities, and developer documentation never require a paid plan. Paid billing is disabled until Phase 11."
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-3">
        {TIERS.map((tier) => (
          <div key={tier.name} className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6">
            <h2 className="text-base font-semibold text-[var(--fg-strong)]">{tier.name}</h2>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-semibold text-[var(--fg-strong)]">{tier.price}</span>
              <span className="text-xs text-[var(--fg-muted)]">{tier.period}</span>
            </div>
            <p className="mt-3 text-sm text-[var(--fg-secondary)]">{tier.description}</p>
            <ul className="mt-6 flex-1 space-y-2 text-xs text-[var(--fg-secondary)]">
              {tier.features.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
            <Link
              href="/auth/get-started"
              className="mt-6 rounded-full border border-[var(--border)] py-2.5 text-center text-xs font-medium text-[var(--fg-strong)] hover:bg-[var(--surface)]"
            >
              Get Started
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
