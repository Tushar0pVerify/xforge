import { InfoCardsPage } from '@/components/InfoCardsPage';

export default function AboutPage() {
  return (
    <InfoCardsPage
      eyebrow="About XForge"
      title="Independent software engineering for curious minds."
      description="Built on three non-negotiable principles: technical modularity, transparent disclosures, and zero publisher misrepresentation."
      cards={[
        { eyebrow: 'INDEPENDENCE', title: 'Multi-Game & General Purpose', body: 'XForge is never positioned as a single-game bot or official publisher companion.' },
        { eyebrow: 'CHOICE', title: 'Automation Is Never Mandatory', body: 'Community, analytics, AI insights, and SDK tools work independently without automation.' },
        { eyebrow: 'DESIGN', title: 'Quiet, Intentional Craft', body: 'Inspired by Apple, Linear, Vercel, and Nothing—prioritizing clarity over noise.' }
      ]}
    />
  );
}
