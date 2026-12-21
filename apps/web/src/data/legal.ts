export interface LegalDoc {
  slug: string;
  title: string;
  version: string;
  category: 'Core Agreements' | 'Disclosures & Independence' | 'Community & Marketplace' | 'Security, IP & Governance';
  summary: string;
  clauses: string[];
}

export const LEGAL_DRAFT_NOTICE =
  'DRAFT — Requires qualified legal review before commercial publication. Disclaimers do not provide complete immunity from legal responsibility and nothing here excludes liability that cannot lawfully be excluded.';

export const LEGAL_DOCS: LegalDoc[] = [
  {
    slug: 'terms-of-service',
    title: 'Terms of Service',
    version: '0.9-draft',
    category: 'Core Agreements',
    summary: 'Governs access to XForge websites, software tools, cloud dashboards, and community services.',
    clauses: [
      'XForge is an independent platform; you are responsible for complying with applicable laws and third-party terms.',
      'Access to optional tools requires explicit informed consent where additional permissions or risks apply.',
      'We may suspend or terminate access for security threats, abuse, or policy violations.'
    ]
  },
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    version: '0.9-draft',
    category: 'Core Agreements',
    summary: 'Explains what account, consent, and diagnostic data XForge collects and how users control or export it.',
    clauses: [
      'We collect only the minimum identity and telemetry data necessary to operate XForge ID and Cloud.',
      'Consent records store user ID, policy version, disclosure version, product, and UTC timestamp.',
      'Users may export their data or request account deletion from XForge Cloud.'
    ]
  },
  {
    slug: 'cookie-policy',
    title: 'Cookie Policy',
    version: '0.9-draft',
    category: 'Core Agreements',
    summary: 'Details strictly necessary session cookies and optional preference storage.',
    clauses: [
      'Essential cookies maintain authenticated XForge ID sessions and CSRF protection.',
      'Theme preference (light/dark) is stored locally without third-party ad tracking.'
    ]
  },
  {
    slug: 'acceptable-use-policy',
    title: 'Acceptable Use Policy',
    version: '0.9-draft',
    category: 'Core Agreements',
    summary: 'Defines prohibited technical and behavioral conduct across all XForge services.',
    clauses: [
      'Prohibits malware distribution, credential theft, unauthorized account access, and anti-cheat circumvention.',
      'Prohibits automated abuse, scraping, denial-of-service activity, and fraudulent impersonation.'
    ]
  },
  {
    slug: 'eula',
    title: 'End User License Agreement',
    version: '0.9-draft',
    category: 'Core Agreements',
    summary: 'License terms for downloadable XForge desktop utilities, CLI tools, and SDK packages.',
    clauses: [
      'Grants a limited, revocable, non-exclusive license to install and run verified XForge binaries.',
      'Binaries include SHA-256 checksums and permission disclosures prior to download.'
    ]
  },
  {
    slug: 'independent-platform-disclaimer',
    title: 'Independent Platform Disclaimer',
    version: '1.0-draft',
    category: 'Disclosures & Independence',
    summary: 'Clarifies XForge’s strict independence from all third-party game publishers and service providers.',
    clauses: [
      'XForge is not affiliated with, endorsed by, sponsored by, or officially associated with any third-party game publisher or developer unless expressly stated.',
      'All third-party trademarks belong to their respective owners and are referenced strictly for identification or compatibility.'
    ]
  },
  {
    slug: 'third-party-services-disclaimer',
    title: 'Third-Party Services Disclaimer',
    version: '0.9-draft',
    category: 'Disclosures & Independence',
    summary: 'Covers external OAuth providers, Discord, payment processors, and user-connected integrations.',
    clauses: [
      'Third-party services operate under their own terms of service and privacy policies.',
      'XForge does not control third-party availability or enforcement decisions.'
    ]
  },
  {
    slug: 'software-risk-disclosure',
    title: 'Software Risk Disclosure',
    version: '0.9-draft',
    category: 'Disclosures & Independence',
    summary: 'Explicit risk disclosure presented prior to software download, installation, or optional workflow activation.',
    clauses: [
      'Some third-party platforms restrict or prohibit external automation or overlay utilities.',
      'Using optional software tools may result in restrictions, suspension, or termination of third-party accounts.',
      'XForge provides no guarantee against third-party enforcement.'
    ]
  },
  {
    slug: 'user-responsibility-policy',
    title: 'User Responsibility Policy',
    version: '0.9-draft',
    category: 'Disclosures & Independence',
    summary: 'Confirms users must hold authorization for any system or account they connect.',
    clauses: [
      'Users independently choose whether to enable optional tools or configurations.',
      'Users must verify authorization before connecting any external account or system.'
    ]
  },
  {
    slug: 'community-guidelines',
    title: 'Community Guidelines',
    version: '0.9-draft',
    category: 'Community & Marketplace',
    summary: 'Behavioral rules for XForge Hub and the official XForge Discord community.',
    clauses: [
      'Zero tolerance for harassment, hate speech, doxxing, credential trading, or malicious payloads.',
      'Dynamic game-specific channels remain subordinate to XForge’s neutral community standards.'
    ]
  },
  {
    slug: 'automation-and-integration-policy',
    title: 'Automation and Integration Policy',
    version: '0.9-draft',
    category: 'Disclosures & Independence',
    summary: 'Standards for optional user-controlled workflows and third-party API integrations.',
    clauses: [
      'Automation is never mandatory to participate in XForge Hub, Docs, or developer tools.',
      'Tools intended to bypass anti-cheat controls or evade enforcement are strictly banned.'
    ]
  },
  {
    slug: 'marketplace-terms',
    title: 'Marketplace Terms',
    version: '0.9-draft',
    category: 'Community & Marketplace',
    summary: 'Rules governing publishing, scanning, licensing, and downloading items in XForge Market.',
    clauses: [
      'All submissions undergo automated security scanning and manifest permission review.',
      'XForge may delist or disable any extension for security, legal, or policy reasons.'
    ]
  },
  {
    slug: 'creator-agreement',
    title: 'Creator Agreement',
    version: '0.9-draft',
    category: 'Community & Marketplace',
    summary: 'Obligations and representations for verified XForge Market creators.',
    clauses: [
      'Creators warrant that submitted templates and extensions are original or properly licensed.',
      'Creators must accurately disclose all required permissions and third-party compatibility limits.'
    ]
  },
  {
    slug: 'developer-terms',
    title: 'Developer Terms',
    version: '0.9-draft',
    category: 'Community & Marketplace',
    summary: 'Governs usage of XForge SDK, APIs, OAuth scopes, and webhooks.',
    clauses: [
      'Applications must request least-privilege permission scopes and protect API secrets.',
      'Rate limits and webhook signature verification are mandatory.'
    ]
  },
  {
    slug: 'subscription-policy',
    title: 'Subscription Policy',
    version: '0.9-draft',
    category: 'Core Agreements',
    summary: 'Billing cycles, renewals, and plan changes for XForge Pro and Team tiers.',
    clauses: [
      'Subscriptions renew automatically until canceled in XForge Cloud Billing.',
      'Core community access and XForge Basic remain free without a subscription.'
    ]
  },
  {
    slug: 'refund-policy',
    title: 'Refund Policy',
    version: '0.9-draft',
    category: 'Core Agreements',
    summary: 'Eligibility and timelines for subscription or marketplace refund requests.',
    clauses: [
      'Refund requests are evaluated transparently via XForge Support.',
      'Mandatory statutory consumer refund rights remain unaffected.'
    ]
  },
  {
    slug: 'intellectual-property-policy',
    title: 'Intellectual Property Policy',
    version: '0.9-draft',
    category: 'Security, IP & Governance',
    summary: 'Protects XForge IP and respects third-party copyrights and trademarks.',
    clauses: [
      'XForge does not distribute unauthorized game assets or proprietary publisher binaries.',
      'Rights holders may submit formal takedown requests through the Legal Center.'
    ]
  },
  {
    slug: 'trademark-policy',
    title: 'Trademark Policy',
    version: '0.9-draft',
    category: 'Security, IP & Governance',
    summary: 'Guidelines for referencing XForge marks and third-party trademarks accurately.',
    clauses: [
      'Follow XForge Brand Guidelines when referencing the XForge name or Monolith Aperture mark.',
      'Never use XForge branding to imply publisher sponsorship or official game affiliation.'
    ]
  },
  {
    slug: 'copyright-complaint-policy',
    title: 'Copyright Complaint Policy',
    version: '0.9-draft',
    category: 'Security, IP & Governance',
    summary: 'DMCA / copyright takedown intake, review, removal, and counter-notice appeal workflow.',
    clauses: [
      'Dedicated intake channel for copyright owners and game publishers.',
      'Includes structured review, temporary disablement, creator notification, and appeal handling.'
    ]
  },
  {
    slug: 'content-reporting-policy',
    title: 'Content Reporting Policy',
    version: '0.9-draft',
    category: 'Community & Marketplace',
    summary: 'How community posts, marketplace listings, and DMs are reported and moderated.',
    clauses: [
      'Users can flag any post, comment, or package for moderator review.',
      'Every enforcement action is logged with reason codes and appeal options.'
    ]
  },
  {
    slug: 'security-policy',
    title: 'Security Policy',
    version: '0.9-draft',
    category: 'Security, IP & Governance',
    summary: 'Overview of authentication hardening, encryption, RBAC, and audit logging.',
    clauses: [
      'Server-side authorization, rate limiting, and secret isolation across all services.',
      'Signed releases and SHA-256 verification for all downloadable artifacts.'
    ]
  },
  {
    slug: 'responsible-disclosure-policy',
    title: 'Responsible Disclosure Policy',
    version: '0.9-draft',
    category: 'Security, IP & Governance',
    summary: 'Coordinated vulnerability reporting guidelines for security researchers.',
    clauses: [
      'Report security issues privately via security@xforge.dev or GitHub Security Advisories.',
      'Avoid accessing other users’ data or disrupting production availability during testing.'
    ]
  },
  {
    slug: 'account-termination-policy',
    title: 'Account Termination Policy',
    version: '0.9-draft',
    category: 'Security, IP & Governance',
    summary: 'Voluntary account deletion and involuntary suspension criteria.',
    clauses: [
      'Users can initiate self-service account deletion from XForge Cloud.',
      'Severe AUP or security violations may result in immediate session revocation.'
    ]
  },
  {
    slug: 'limitation-of-liability',
    title: 'Limitation of Liability',
    version: '0.9-draft',
    category: 'Disclosures & Independence',
    summary: 'Standard software liability boundaries subject to applicable law.',
    clauses: [
      'Software is provided on an "as-is" and "as-available" basis to the extent permitted by law.',
      'Nothing in these terms excludes liability that cannot lawfully be excluded.'
    ]
  },
  {
    slug: 'data-retention-policy',
    title: 'Data Retention Policy',
    version: '0.9-draft',
    category: 'Security, IP & Governance',
    summary: 'Retention schedules for sessions, audit logs, consent records, and deleted accounts.',
    clauses: [
      'Consent and legal acceptance logs are retained as required for compliance verification.',
      'Deleted user account data is purged on a documented schedule.'
    ]
  }
];
