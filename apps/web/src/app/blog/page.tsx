import { InfoCardsPage } from '@/components/InfoCardsPage';

export default function BlogPage() {
  return (
    <InfoCardsPage
      eyebrow="Blog"
      title="Engineering notes and ecosystem updates."
      description="Design decisions, architecture deep-dives, and transparency reports from the XForge team."
      cards={[
        { eyebrow: 'DESIGN', title: 'Why XForge Chose Monochrome Minimalism', body: 'Stripping away gaming clichés in favor of Apple, Linear, and Vercel-inspired clarity.' },
        { eyebrow: 'ARCHITECTURE', title: 'Building an Independent Multi-Game Platform', body: 'Why no third-party game publisher or service should ever be a mandatory dependency.' },
        { eyebrow: 'TRUST', title: 'Consent Records as First-Class Infrastructure', body: 'Versioning disclosures, SHA-256 manifests, and clear risk communication.' }
      ]}
    />
  );
}
