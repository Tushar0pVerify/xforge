import { InfoCardsPage } from '@/components/InfoCardsPage';

export default function StatusPage() {
  return (
    <InfoCardsPage
      eyebrow="XForge Status"
      title="Service health & availability."
      description="Preview baseline for XForge platform components. Live telemetry hooks connect once backend services are deployed."
      cards={[
        { eyebrow: 'PREVIEW · STATIC', title: 'Official Website & Docs', body: 'Next.js App Router frontend built and verified locally.' },
        { eyebrow: 'PLANNED · PHASE 4', title: 'XForge ID & API Gateway', body: 'NestJS + PostgreSQL + Redis services scheduled for Phase 4.' },
        { eyebrow: 'PLANNED · PHASE 5', title: 'XForge Hub & WebSockets', body: 'Real-time community feed and Discord bot bridge scheduled for Phases 5–6.' }
      ]}
    />
  );
}
