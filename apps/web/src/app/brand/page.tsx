import { PageHeader } from '@/components/PageHeader';

const SWATCHES = [
  { name: 'Pure Black', hex: '#000000' },
  { name: 'Graphite', hex: '#1D1D1F' },
  { name: 'Dark Gray', hex: '#424245' },
  { name: 'Neutral Gray', hex: '#86868B' },
  { name: 'Silver', hex: '#F5F5F7' },
  { name: 'Pure White', hex: '#FFFFFF' }
];

export default function BrandPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Brand Resources"
        title="Monolith Aperture & Monochrome System."
        description="Official XForge brand marks, color tokens, and usage rules. Never alter proportions or imply third-party game publisher endorsement."
      />
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-14 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-white p-10">
            <img src="/brand/xforge-logo.svg" alt="XForge Light Logo" className="h-14" />
            <p className="mt-4 text-xs text-[#86868B]">Primary Horizontal Lockup (Light Surface)</p>
          </div>
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-black p-10">
            <img src="/brand/xforge-icon-white.svg" alt="XForge Dark Icon" className="h-14 w-14" />
            <p className="mt-4 text-xs text-[#86868B]">Monolith Aperture Symbol (Dark Surface)</p>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--fg-muted)]">Color Palette</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-6">
            {SWATCHES.map((s) => (
              <div key={s.hex} className="rounded-xl border border-[var(--border)] p-3 text-xs">
                <div className="h-12 rounded-lg border border-[var(--border)]" style={{ backgroundColor: s.hex }} />
                <p className="mt-2 font-medium text-[var(--fg-strong)]">{s.name}</p>
                <p className="font-mono text-[var(--fg-muted)]">{s.hex}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
