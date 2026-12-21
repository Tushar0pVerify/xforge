export interface ReleaseItem {
  version: string;
  channel: 'Stable' | 'Beta';
  date: string;
  os: 'Windows' | 'macOS' | 'Linux';
  filename: string;
  size: string;
  sha256: string;
  notes: string[];
  permissions: string[];
  limitations: string[];
}

export const RELEASES: ReleaseItem[] = [
  {
    version: '1.0.0',
    channel: 'Stable',
    date: '2026-12-20',
    os: 'Windows',
    filename: 'XForge-1.0.0-win-x64.exe',
    size: '42.4 MB',
    sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    notes: ['Initial XForge Basic desktop utility preview', 'Monochrome UI with Light/Dark sync', 'SHA-256 manifest verification'],
    permissions: ['Local user config folder (~/.xforge)', 'Optional manual update check'],
    limitations: ['Preview release manifest — binary distribution hooks into S3 in Phase 9']
  },
  {
    version: '1.0.0',
    channel: 'Stable',
    date: '2026-12-20',
    os: 'macOS',
    filename: 'XForge-1.0.0-darwin-universal.dmg',
    size: '39.8 MB',
    sha256: '8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4',
    notes: ['Universal Apple Silicon & Intel build target', 'Native monochrome menu bar utility'],
    permissions: ['~/Library/Application Support/XForge'],
    limitations: ['Preview release manifest — notarized DMG pipeline configured in Phase 9']
  },
  {
    version: '1.0.0',
    channel: 'Stable',
    date: '2026-12-20',
    os: 'Linux',
    filename: 'XForge-1.0.0-linux-x64.AppImage',
    size: '38.1 MB',
    sha256: '2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae',
    notes: ['Portable AppImage packaging', 'CLI & Wayland/X11 diagnostic support'],
    permissions: ['~/.config/xforge'],
    limitations: ['Preview release manifest — GPG signature metadata added in Phase 9']
  },
  {
    version: '1.1.0-beta.1',
    channel: 'Beta',
    date: '2026-12-21',
    os: 'Windows',
    filename: 'XForge-1.1.0-beta.1-win-x64.exe',
    size: '44.1 MB',
    sha256: '4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a',
    notes: ['Includes XForge Studio dry-run simulator preview', 'Experimental Labs feature flag toggle'],
    permissions: ['Local sandbox directory', 'Opt-in Labs telemetry'],
    limitations: ['Beta software — expect breaking schema changes']
  }
];

export const COMMUNITY_CATEGORIES = [
  'Announcements',
  'General discussion',
  'Introductions',
  'Technology',
  'Gaming',
  'Artificial intelligence',
  'Software development',
  'Automation discussions',
  'Configuration sharing',
  'Educational resources',
  'Community projects',
  'Product discussions',
  'Feature requests',
  'Bug reports',
  'Technical support',
  'Developer discussions',
  'Off-topic'
];

export const MARKETPLACE_ITEMS = [
  {
    id: 'mk-studio-latency',
    name: 'Network & Latency Telemetry Pack',
    author: 'XForge Core',
    type: 'Configuration Template',
    compatibility: 'Basic / Studio v1.0+',
    verified: true,
    summary: 'Read-only diagnostic layout for tracking regional ping jitter and packet loss.'
  },
  {
    id: 'mk-theme-graphite',
    name: 'Graphite High-Contrast Theme',
    author: 'XForge Design',
    type: 'Theme',
    compatibility: 'Studio / Cloud v1.0+',
    verified: true,
    summary: 'Pure #1D1D1F monochrome surface preset tuned for low-glare environments.'
  },
  {
    id: 'mk-sdk-webhook',
    name: 'Signed Webhook Verifier',
    author: 'XForge SDK Team',
    type: 'Developer Integration',
    compatibility: 'SDK v1.0+',
    verified: true,
    summary: 'Drop-in HMAC-SHA256 verification middleware for Next.js and NestJS endpoints.'
  },
  {
    id: 'mk-edu-workflow',
    name: 'Dry-Run Workflow Starter',
    author: 'Community Verified',
    type: 'Educational Resource',
    compatibility: 'Studio v1.0+',
    verified: true,
    summary: 'Annotated simulation graph demonstrating safe user-triggered state machines.'
  }
];
