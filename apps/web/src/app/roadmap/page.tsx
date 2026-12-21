import { InfoCardsPage } from '@/components/InfoCardsPage';

export default function RoadmapPage() {
  return (
    <InfoCardsPage
      eyebrow="Roadmap"
      title="Phased ecosystem delivery."
      description="Transparent engineering phases from brand identity to full backend, community, and admin platform."
      cards={[
        { eyebrow: 'DONE · PHASES 1–2', title: 'Brand Identity & Asset Library', body: 'Monolith Aperture XF mark, monochrome tokens, 32 SVGs, PNG/WebP/ICO/PDF exports.' },
        { eyebrow: 'DONE · PHASE 3', title: 'Official XForge Website', body: 'Light-first monochrome web presence covering all 12 products and 25 draft legal docs.' },
        { eyebrow: 'NEXT · PHASES 4–7', title: 'XForge ID, Hub, Discord & Cloud', body: 'NestJS + PostgreSQL + Prisma backend, passkeys/2FA, live Hub, Discord bot, and Cloud dashboard.' },
        { eyebrow: 'PLANNED · PHASES 8–15', title: 'Market, Billing, Admin & QA', body: 'Software distribution, scanned Marketplace, billing, Admin console, and security audit.' }
      ]}
    />
  );
}
