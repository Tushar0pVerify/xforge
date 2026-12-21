import { InfoCardsPage } from '@/components/InfoCardsPage';

export default function SecurityPage() {
  return (
    <InfoCardsPage
      eyebrow="Security"
      title="Defense-in-depth across identity, files, and APIs."
      description="Every component is engineered around least-privilege scopes, server-side authorization, and verifiable artifacts."
      cards={[
        { eyebrow: 'IDENTITY', title: 'Passkeys, 2FA & Session Control', body: 'Support for WebAuthn passkeys, TOTP recovery codes, and per-device revocation.' },
        { eyebrow: 'SUPPLY CHAIN', title: 'SHA-256 & Marketplace Scanning', body: 'Checksums on all releases plus automated manifest and payload scanning before publishing.' },
        { eyebrow: 'API & AUDIT', title: 'RBAC, Rate Limits & HMAC Webhooks', body: 'Server-side permission checks, signed webhooks, and immutable consent/audit logs.' }
      ]}
    />
  );
}
