/**
 * site.config.ts — every protocol and site-level setting lives in this one file.
 *
 * Edit the protocol name, production domain, contact addresses, SDK install commands,
 * hosted prover checkout links, ecosystem grant URL and optional ad client,
 * then run `npm run og && npm run build`.
 *
 * While `url` remains https://example.com, every page outputs noindex and
 * robots.txt blocks crawlers. Switch `url` to your live domain to enable indexing.
 */

export const site = {
  /** Protocol / network name shown in header, titles, verifier receipts and legal pages. */
  name: 'Nullproof',
  /** SDK package and CLI binary identifiers used in code & command snippets. */
  sdkPackage: '@nullproof/sdk',
  cliBinary: 'nullproof',
  /** Positioning line used on the home title and generated 1200x630 OG card. */
  tagline: 'Verifiable state proofs in twelve kilobytes, settled without middlemen',
  /** Default meta description (120–160 characters). */
  description:
    'Nullproof is an open-source zero-knowledge state-proof protocol, Rust and TypeScript prover SDK, and dedicated GPU prover cluster settling 11.8 kB receipts.',
  /** Current protocol specification release and succinct proof metrics. */
  protocolVersion: '1.4.2',
  proofSize: '11.8 kB',
  verifyTime: '1.9 ms',
  coreLicense: 'Apache-2.0 / MIT',
  /** Live production URL without trailing slash. */
  url: 'https://example.com',
  /** Primary site language (<html lang>). */
  lang: 'en',
  /** Primary contact address for legal notices and mailto form fallback. */
  email: 'hello@example.com',
  /** Dedicated inbox addresses on /contact/. Leave empty to omit a channel. */
  emails: {
    enterprise: 'enterprise@example.com',
    audits: 'audits@example.com',
    grants: 'grants@example.com',
    security: 'security@example.com',
  },
  /** Legal entity shown in the footer, audit disclaimers and legal notices. */
  company: {
    legalName: 'Nullproof Foundation',
    address: 'Bahnhofstrasse 42, Suite 400, 6300 Zug, Switzerland',
    founded: 2024,
  },
  /** Public source repository and formal specification links (open in a new tab). */
  repoUrl: 'https://code.example.org/nullproof/protocol',
  specUrl: 'https://specs.example.org/nullproof/v1-4',
  /**
   * Optional external ecosystem grant or sponsorship application URL.
   * Leave empty to route grant buttons cleanly to /contact/?topic=grant.
   */
  grantUrl: '',

  /** Primary developer install commands surfaced in hero & circuit docs. */
  install: {
    ts: 'npm install @nullproof/sdk @nullproof/verifier',
    rust: 'cargo add nullproof-prover nullproof-verifier',
    cli: 'curl -fsSL https://get.example.org/nullproof | sh',
  },

  /** Community and infrastructure telemetry links (external URLs open in a new tab). */
  social: [
    { label: 'Protocol Repo', href: 'https://code.example.org/nullproof/protocol' },
    { label: 'Formal Specs', href: 'https://specs.example.org/nullproof/v1-4' },
    { label: 'Research Forum', href: 'https://forum.example.org/nullproof' },
    { label: 'Prover Status', href: 'https://status.example.org/nullproof' },
  ],

  /** Top navigation bar. */
  nav: [
    { label: 'Verifier', href: '/verifier/' },
    { label: 'Circuits', href: '/circuits/' },
    { label: 'Audits', href: '/audits/' },
    { label: 'Pricing', href: '/pricing/' },
    { label: 'Research', href: '/research/' },
  ],

  /** Header and closing CTA buttons. */
  cta: {
    primary: { label: 'Launch Prover', href: '/pricing/' },
    secondary: { label: 'Live Verifier', href: '/verifier/' },
    enterprise: { label: 'Dedicated Sequencer', href: '/contact/?plan=sequencer' },
  },

  /** Hairline status bar above the header. Set `text` to '' to hide it. */
  announcement: {
    text: 'PROTOCOL v1.4.2 // Kestrel Q4 formal audit complete (0 critical · 0 high) — inspect dossier',
    href: '/audits/#2026-q4-arithmetization-core',
  },

  /** Footer columns. */
  footer: {
    blurb:
      'Deterministic zero-knowledge state proofs, constant-size 11.8 kB settlement receipts and zero-retention GPU prover clusters. Open-source circuits under Apache-2.0 / MIT.',
    columns: [
      {
        title: 'Protocol',
        links: [
          { label: 'Interactive Verifier', href: '/verifier/' },
          { label: 'Standard Circuits', href: '/circuits/' },
          { label: 'Security Audits', href: '/audits/' },
          { label: 'Formal Specification', href: 'https://specs.example.org/nullproof/v1-4' },
        ],
      },
      {
        title: 'Infrastructure',
        links: [
          { label: 'Prover Cluster Pricing', href: '/pricing/' },
          { label: 'Compare Prover Tiers', href: '/pricing/#compare' },
          { label: 'Dedicated Sequencer', href: '/contact/?plan=sequencer' },
          { label: 'Ecosystem Grants', href: '/contact/?topic=grant' },
        ],
      },
      {
        title: 'Foundation',
        links: [
          { label: 'About Nullproof', href: '/about/' },
          { label: 'Cryptography Research', href: '/research/' },
          { label: 'Research RSS', href: '/research/rss.xml' },
          { label: 'Contact & Disclosure', href: '/contact/' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy Policy', href: '/privacy/' },
          { label: 'Terms & Non-Financial Notice', href: '/terms/' },
          { label: 'SLA & Refund Policy', href: '/refund/' },
        ],
      },
    ],
  },

  /**
   * Hosted Prover Cluster & Dedicated Sequencer checkout links.
   * Keys match `id` in src/content/plans/*.json.
   * Empty strings fall back cleanly to /circuits/ (for self-hosted open prover) or /contact/?plan=<id>.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    links: {
      open: { monthly: '', annual: '' },
      cluster: { monthly: '', annual: '' },
      sequencer: { monthly: '', annual: '' },
    } as Record<string, { monthly: string; annual: string }>,
  },

  /** Form backend URL for /contact/. Empty = opens visitor's mail client via mailto:. */
  formEndpoint: '',

  /** Domains automatically tagged with rel="sponsored nofollow noopener" inside Markdown. */
  affiliateHosts: [] as string[],

  /**
   * Optional AdSense monetization on cryptography research notes (/research/*).
   * Leave adsenseClient empty and zero ad scripts, slots or /ads.txt are emitted.
   */
  ads: {
    adsenseClient: '',
    slots: {
      paper: '',
    } as Record<string, string>,
  },
} as const;

export type Site = typeof site;

/** True while `site.url` is still the example.com placeholder. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
