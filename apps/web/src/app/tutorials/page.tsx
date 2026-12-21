import { InfoCardsPage } from '@/components/InfoCardsPage';

export default function TutorialsPage() {
  return (
    <InfoCardsPage
      eyebrow="Tutorials"
      title="Step-by-step walkthroughs."
      description="Hands-on guides for creators, developers, and community contributors."
      cards={[
        { eyebrow: 'BEGINNER', title: 'Verifying Release Checksums', body: 'Use sha256sum or Get-FileHash to confirm downloaded installers match published manifests.' },
        { eyebrow: 'STUDIO', title: 'Creating Your First Dry-Run Workflow', body: 'Model conditional rules in XForge Studio and validate behavior with synthetic inputs.' },
        { eyebrow: 'DEVELOPERS', title: 'Building a Scoped XForge Extension', body: 'Package a read-only telemetry plugin with least-privilege manifest permissions.' }
      ]}
    />
  );
}
