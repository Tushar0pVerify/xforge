import { InfoCardsPage } from '@/components/InfoCardsPage';

export default function SupportPage() {
  return (
    <InfoCardsPage
      eyebrow="XForge Support"
      title="Help center & troubleshooting."
      description="Answers for installation, XForge ID security, checksum verification, and community moderation."
      cards={[
        { eyebrow: 'ACCOUNT', title: 'XForge ID & Recovery Codes', body: 'Enable TOTP 2FA or WebAuthn passkeys and manage active sessions per device.' },
        { eyebrow: 'DOWNLOADS', title: 'Verifying File Integrity', body: 'Compare downloaded binaries against published SHA-256 digests before running.' },
        { eyebrow: 'POLICY', title: 'Third-Party Terms & Enforcement', body: 'XForge cannot appeal or bypass third-party game publisher enforcement actions.' }
      ]}
    />
  );
}
