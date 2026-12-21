import { InfoCardsPage } from '@/components/InfoCardsPage';
import { RELEASES } from '@/data/ecosystem';

export default function ReleasesPage() {
  return (
    <InfoCardsPage
      eyebrow="Release Notes"
      title="Version history across platforms."
      description="Detailed notes, SHA-256 digests, and permission changes for each release."
      cards={RELEASES.map((r) => ({
        eyebrow: `${r.channel} · ${r.os} · ${r.date}`,
        title: `${r.filename} (v${r.version})`,
        body: `${r.notes.join('. ')}. SHA-256: ${r.sha256.slice(0, 16)}…`
      }))}
    />
  );
}
