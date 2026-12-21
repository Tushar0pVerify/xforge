import { InfoCardsPage } from '@/components/InfoCardsPage';

export default function DocsPage() {
  return (
    <InfoCardsPage
      eyebrow="Documentation"
      title="Technical reference for every XForge module."
      description="Clear guides covering installation, permission scopes, Studio workflows, and SDK integration."
      cards={[
        { eyebrow: '01', title: 'Getting Started', body: 'Install XForge Basic, verify SHA-256 checksums, and configure your local workspace profile.' },
        { eyebrow: '02', title: 'Permission Scopes', body: 'Understand every filesystem, network, and API scope before enabling optional modules.' },
        { eyebrow: '03', title: 'XForge Studio Schemas', body: 'Build deterministic, dry-run tested configuration graphs without third-party lock-in.' },
        { eyebrow: '04', title: 'XForge SDK Reference', body: 'Authenticate with scoped tokens, subscribe to signed webhooks, and publish extensions.' },
        { eyebrow: '05', title: 'Informed Consent Architecture', body: 'How XForge logs policy versions, disclosure acknowledgments, and user-controlled flags.' },
        { eyebrow: '06', title: 'Security & Compliance', body: 'RBAC, encryption at rest, passkeys, and responsible vulnerability reporting.' }
      ]}
    />
  );
}
