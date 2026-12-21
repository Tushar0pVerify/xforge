import { PageHeader } from './PageHeader';

export interface InfoCard {
  eyebrow?: string;
  title: string;
  body: string;
}

export function InfoCardsPage({
  eyebrow,
  title,
  description,
  cards
}: {
  eyebrow: string;
  title: string;
  description: string;
  cards: InfoCard[];
}) {
  return (
    <div>
      <PageHeader eyebrow={eyebrow} title={title} description={description} />
      <div className="mx-auto grid max-w-6xl gap-5 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {cards.map((card) => (
          <div key={card.title} className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6">
            {card.eyebrow && (
              <p className="text-xs font-mono uppercase tracking-wider text-[var(--fg-muted)]">{card.eyebrow}</p>
            )}
            <h2 className="mt-2 text-base font-semibold text-[var(--fg-strong)]">{card.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">{card.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
