export interface ProductSpec {
  slug: string;
  name: string;
  tagline: string;
  category: 'Core Software' | 'Intelligence & Studio' | 'Platform & Identity' | 'Developer & Ops';
  tier: string;
  summary: string;
  icon: string;
  capabilities: string[];
  permissions: string[];
  limitations: string[];
}

export const PRODUCTS: ProductSpec[] = [
  {
    slug: 'basic',
    name: 'XForge Basic',
    tagline: 'Essential utilities, free for everyone.',
    category: 'Core Software',
    tier: 'Free',
    summary:
      'Lightweight, user-controlled system utilities, diagnostics, and multi-game workspace tools with zero mandatory automation.',
    icon: '/brand/products/xforge-basic.svg',
    capabilities: [
      'System & network latency diagnostics',
      'Local workspace profile presets',
      'Read-only configuration inspector',
      'Offline-capable utility runner'
    ],
    permissions: ['Local configuration directory read/write', 'Optional update check requests'],
    limitations: [
      'No cloud sync or multi-device state',
      'Does not bypass anti-cheat or publisher controls'
    ]
  },
  {
    slug: 'pro',
    name: 'XForge Pro',
    tagline: 'Advanced customization and modular power.',
    category: 'Core Software',
    tier: 'Pro',
    summary:
      'Extended plugin slots, custom workflow triggers, priority telemetry export, and multi-profile switching across supported environments.',
    icon: '/brand/products/xforge-pro.svg',
    capabilities: [
      'Multi-profile configuration management',
      'Signed community plugin runtime',
      'Detailed local performance & session logs',
      'Priority release channel access'
    ],
    permissions: ['Scoped plugin execution permissions', 'Encrypted local keychain storage'],
    limitations: [
      'All optional tools remain user-triggered and subject to third-party terms',
      'No warranty against third-party account enforcement'
    ]
  },
  {
    slug: 'ai',
    name: 'XForge AI',
    tagline: 'Analytical insights and educational assistance.',
    category: 'Intelligence & Studio',
    tier: 'Included / Metered',
    summary:
      'Transparent AI assistant for strategy analysis, configuration explanations, documentation search, and code/workflow guidance.',
    icon: '/brand/products/xforge-ai.svg',
    capabilities: [
      'Configuration & workflow explanation',
      'Post-session performance analysis',
      'SDK code & schema generation assistance',
      'Explicit source & confidence attribution'
    ],
    permissions: ['Explicitly submitted prompt & context data only'],
    limitations: [
      'Advisory insights only—not autonomous gameplay execution',
      'Outputs may contain inaccuracies and require user verification'
    ]
  },
  {
    slug: 'studio',
    name: 'XForge Studio',
    tagline: 'Visual configuration editor and simulator.',
    category: 'Intelligence & Studio',
    tier: 'Free / Pro',
    summary:
      'Node-based workflow designer, JSON/YAML schema validator, and dry-run simulation sandbox before deploying any configuration.',
    icon: '/brand/products/xforge-studio.svg',
    capabilities: [
      'Visual node & rule graph editor',
      'Deterministic dry-run simulation mode',
      'Versioned diffing and rollback',
      'Exportable XForge Market templates'
    ],
    permissions: ['Sandboxed local simulation environment'],
    limitations: ['Simulations use synthetic inputs unless explicitly connected by the user']
  },
  {
    slug: 'hub',
    name: 'XForge Hub',
    tagline: 'One unified community for every interest.',
    category: 'Platform & Identity',
    tier: 'Free',
    summary:
      'Central discussion forums, community feed, groups, direct messages, polls, badges, and transparent moderation—without game-specific silos.',
    icon: '/brand/products/xforge-hub.svg',
    capabilities: [
      'Threaded forums & dynamic topic categories',
      'Creator profiles, reactions & reputation',
      'Direct messages & community events',
      'Content reporting & moderation workflow'
    ],
    permissions: ['Public profile visibility settings', 'Notification preferences'],
    limitations: ['Strictly prohibits malware, credential sharing, and harassment']
  },
  {
    slug: 'cloud',
    name: 'XForge Cloud',
    tagline: 'Central dashboard and encrypted sync.',
    category: 'Platform & Identity',
    tier: 'Free / Pro',
    summary:
      'Unified control center for your products, configurations, devices, notifications, billing, privacy controls, and consent history.',
    icon: '/brand/products/xforge-cloud.svg',
    capabilities: [
      'Cross-device configuration synchronization',
      'Session & authorized device management',
      'Versioned consent & legal acceptance log',
      'One-click data export and account deletion'
    ],
    permissions: ['Authenticated XForge ID session'],
    limitations: ['Syncs only user-selected configuration scopes']
  },
  {
    slug: 'market',
    name: 'XForge Market',
    tagline: 'Curated templates, plugins, and extensions.',
    category: 'Platform & Identity',
    tier: 'Open Ecosystem',
    summary:
      'Community-built templates, monochrome themes, workflows, and developer integrations—each gated by security scanning and compatibility checks.',
    icon: '/brand/products/xforge-market.svg',
    capabilities: [
      'Verified creator profiles & ratings',
      'Automated manifest & checksum scanning',
      'Version history & compatibility matrix',
      'Abuse & IP takedown reporting'
    ],
    permissions: ['Explicit manifest permission review prior to install'],
    limitations: ['Third-party creator items are governed by Marketplace Terms']
  },
  {
    slug: 'sdk',
    name: 'XForge SDK',
    tagline: 'Open APIs, TypeScript SDK, and webhooks.',
    category: 'Developer & Ops',
    tier: 'Open',
    summary:
      'Build modular extensions, custom integrations, and verified tools with scoped OAuth tokens, typed hooks, and signed webhooks.',
    icon: '/brand/products/xforge-sdk.svg',
    capabilities: [
      'Typed TypeScript & REST/WebSocket APIs',
      'Granular API permission scopes',
      'HMAC-signed webhook delivery',
      'Local CLI & sandbox test harness'
    ],
    permissions: ['Developer-declared least-privilege scopes'],
    limitations: ['Subject to rate limits and Developer Terms']
  },
  {
    slug: 'id',
    name: 'XForge ID',
    tagline: 'One identity across the entire ecosystem.',
    category: 'Platform & Identity',
    tier: 'Core',
    summary:
      'Unified authentication supporting email verification, Google, GitHub, Discord, passkeys, 2FA, recovery codes, and full session control.',
    icon: '/brand/products/xforge-id.svg',
    capabilities: [
      'Passkeys (WebAuthn) & TOTP 2FA',
      'OAuth sign-in (Google, GitHub, Discord)',
      'Per-device session revocation',
      'Audit-logged consent records'
    ],
    permissions: ['Minimal identity claims & user-controlled privacy settings'],
    limitations: ['Never stores or requests third-party game credentials']
  },
  {
    slug: 'labs',
    name: 'XForge Labs',
    tagline: 'Experimental research and early previews.',
    category: 'Intelligence & Studio',
    tier: 'Beta',
    summary:
      'Opt-in workspace for experimental software concepts, telemetry visualizers, and next-generation developer tooling.',
    icon: '/brand/products/xforge-labs.svg',
    capabilities: [
      'Opt-in feature flag toggles',
      'Experimental telemetry & UI prototypes',
      'Direct feedback channel to engineering'
    ],
    permissions: ['Explicit beta & risk disclosure acceptance'],
    limitations: ['Experimental features may change or be retired without notice']
  },
  {
    slug: 'support',
    name: 'XForge Support',
    tagline: 'Documentation, help center, and tickets.',
    category: 'Developer & Ops',
    tier: 'Included',
    summary:
      'Searchable knowledge base, installation guides, troubleshooting checklists, and direct ticket routing for technical and legal inquiries.',
    icon: '/brand/products/xforge-support.svg',
    capabilities: [
      'Structured troubleshooting guides',
      'Authenticated support ticket tracking',
      'Dedicated publisher & IP complaint intake'
    ],
    permissions: ['Ticket diagnostics attached only when approved by user'],
    limitations: ['Cannot assist with bypassing third-party bans or enforcement']
  },
  {
    slug: 'status',
    name: 'XForge Status',
    tagline: 'Transparent availability and incident history.',
    category: 'Developer & Ops',
    tier: 'Public',
    summary:
      'Real-time service health, regional latency indicators, maintenance windows, and post-incident reports across all XForge services.',
    icon: '/brand/products/xforge-status.svg',
    capabilities: [
      'Component-level health tracking',
      'Scheduled maintenance notices',
      'Historical incident postmortems'
    ],
    permissions: ['Public read-only telemetry'],
    limitations: ['Local preview environment displays static baseline indicators']
  }
];
