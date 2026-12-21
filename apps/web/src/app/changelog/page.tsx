import { InfoCardsPage } from '@/components/InfoCardsPage';

export default function ChangelogPage() {
  return (
    <InfoCardsPage
      eyebrow="Changelog"
      title="Recent platform milestones."
      description="Chronological record of shipped brand, web, and platform changes."
      cards={[
        { eyebrow: 'PHASE 3', title: 'Official XForge Website Scaffolded', body: 'Launched Next.js App Router website with light-first monochrome design and 22+ routes.' },
        { eyebrow: 'PHASE 2', title: 'Monolith Aperture Brand Suite Exported', body: 'Generated 32 vector SVGs, 36 PNGs, 31 WebPs, multi-size favicon.ico, and Brand Guidelines PDF.' },
        { eyebrow: 'PHASE 1', title: 'XForge Identity & GitHub Community Live', body: 'Established public core and community repositories with Discussions enabled.' }
      ]}
    />
  );
}
