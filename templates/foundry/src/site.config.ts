/**
 * site.config.ts — single source of truth for every foundry-wide setting.
 *
 * Edit the foundry name, live URL, emails, seat multipliers, Vault Pass pricing,
 * checkout links, affiliate hosts and optional AdSense ID here, then run `npm run build`.
 *
 * While `url` remains https://example.com, every page emits `noindex, nofollow`
 * and /robots.txt blocks search crawlers. Replace `url` with your live domain
 * to open search indexing automatically.
 */

export type SeatTierId = 'solo' | 'studio' | 'company' | 'unlimited';
export type LicenseScopeId = 'web-print' | 'app-embed' | 'vault';

export interface SeatTier {
  id: SeatTierId;
  label: string;
  seats: string;
  multiplier: number;
  vaultPrice: number;
  paymentKey: string;
  note: string;
}

export interface LicenseScope {
  id: LicenseScopeId;
  label: string;
  factor: number;
  badge: string;
  summary: string;
}

export const site = {
  /** Foundry brand name shown in the masthead, page titles, OG plate and EULA pages. */
  name: 'Kerncraft',
  /** Broadsheet motto shown on the home page, colophon and share image. */
  tagline: 'Display typefaces, vector icon grids and UI kits with perpetual licenses',
  /** Default meta description (keep between 120 and 160 characters). */
  description:
    'Kerncraft is an independent digital foundry releasing variable display typefaces, 24px keyline icon sets and static editorial UI kits with perpetual licenses.',
  /** Live canonical origin without trailing slash. */
  url: 'https://example.com',
  /** Primary language tag on <html lang>. */
  lang: 'en',
  /** Locale used for date and currency formatting. */
  locale: 'en-US',
  /** Primary studio inbox. Used on /contact/, legal pages and mailto fallbacks. */
  email: 'hello@example.com',
  /** Dedicated foundry desks on /contact/. Leave any field empty to hide it. */
  emails: {
    licenses: 'licenses@example.com',
    custom: 'custom@example.com',
    support: 'support@example.com',
  },
  /** Registered entity details for footer colophon, JSON-LD and legal documents. */
  company: {
    legalName: 'Kerncraft Studio Ltd.',
    address: '14 Foundry Row, Studio 3C, Halifax, NS B3J 2K9, Canada',
    founded: 2021,
  },
  /** Current specimen broadsheet edition metadata. */
  edition: {
    issue: 'Specimen Sheet No. 09',
    updated: '2026-12-18',
    upm: '1000 UPM · Cubic & TrueType hinted',
  },

  /** External profiles. Always opened in a new tab with rel="noopener". */
  social: [
    { label: 'Type Proofs', href: 'https://proofs.example.org/kerncraft' },
    { label: 'Source & Specimens', href: 'https://code.example.org/kerncraft' },
    { label: 'Broadsheet Feed', href: 'https://social.example.org/kerncraft' },
  ],

  /** Primary masthead navigation. */
  nav: [
    { label: 'Catalog', href: '/catalog/' },
    { label: 'Vault Pass', href: '/pass/' },
    { label: 'Licensing', href: '/licensing/' },
    { label: 'Journal', href: '/journal/' },
    { label: 'About', href: '/about/' },
  ],

  /** Top press-bar announcement. Set `text` to '' to hide completely. */
  announcement: {
    text: 'Specimen Sheet No. 09 — Broadsheet Serif v2.4 optical axis + 480-glyph Keyline 24 v4.0 included in the Vault Pass',
    href: '/pass/',
  },

  /** Footer colophon summary and directory columns. */
  footer: {
    blurb:
      'Independent type, icon and editorial template foundry. Self-hosted .woff2 and .svg files, zero license-check telemetry, and one-time perpetual rights.',
    columns: [
      {
        title: 'Catalog',
        links: [
          { label: 'All digital assets', href: '/catalog/' },
          { label: 'Variable typefaces', href: '/catalog/?filter=typefaces' },
          { label: '24px vector icon sets', href: '/catalog/?filter=icons' },
          { label: 'Astro & print UI kits', href: '/catalog/?filter=kits' },
          { label: 'Free trial samplers', href: '/catalog/?filter=trial' },
        ],
      },
      {
        title: 'Licensing',
        links: [
          { label: 'All-Access Vault Pass', href: '/pass/' },
          { label: '5-rule perpetual EULA', href: '/licensing/' },
          { label: 'Seat-license desk', href: '/#license-desk' },
          { label: 'Custom cuts & enterprise', href: '/contact/?topic=custom' },
        ],
      },
      {
        title: 'Foundry',
        links: [
          { label: 'Specimen journal', href: '/journal/' },
          { label: 'Journal RSS feed', href: '/journal/rss.xml' },
          { label: 'About the foundry', href: '/about/' },
          { label: 'Contact & proofing desk', href: '/contact/' },
        ],
      },
      {
        title: 'Policies',
        links: [
          { label: 'Privacy policy', href: '/privacy/' },
          { label: 'Terms of license', href: '/terms/' },
          { label: 'Refund & defective-file guarantee', href: '/refund/' },
        ],
      },
    ],
  },

  /**
   * Seat-multiplier tiers used by the live Seat-License Calculator on / and /catalog/[slug]/
   * and the pricing cards on /pass/.
   */
  seatTiers: [
    {
      id: 'solo',
      label: '1 Solo',
      seats: '1 workstation',
      multiplier: 1,
      vaultPrice: 145,
      paymentKey: 'vault-solo',
      note: 'Independent designer, writer or developer',
    },
    {
      id: 'studio',
      label: '2–5 Studio',
      seats: 'Up to 5 seats',
      multiplier: 2,
      vaultPrice: 290,
      paymentKey: 'vault-studio',
      note: 'Small studio, agency pod or founding team',
    },
    {
      id: 'company',
      label: '6–25 Company',
      seats: 'Up to 25 seats',
      multiplier: 4,
      vaultPrice: 580,
      paymentKey: 'vault-company',
      note: 'Growing product org & brand department',
    },
    {
      id: 'unlimited',
      label: 'Unlimited Org',
      seats: 'Unlimited org seats',
      multiplier: 7.5,
      vaultPrice: 1088,
      paymentKey: 'vault-unlimited',
      note: 'Worldwide company-wide perpetual deployment',
    },
  ] satisfies readonly SeatTier[],

  /**
   * License scopes selectable in the Seat-License Calculator.
   */
  licenseScopes: [
    {
      id: 'web-print',
      label: 'Web + Print',
      factor: 1,
      badge: 'Standard EULA',
      summary: 'Unlimited self-hosted webfont traffic, print runs, books, packaging & brand marks',
    },
    {
      id: 'app-embed',
      label: 'App Embed',
      factor: 1.5,
      badge: '+ Binary Embed',
      summary: 'Web + Print rights plus native desktop, handheld & console application binary bundling',
    },
    {
      id: 'vault',
      label: 'All-Access Vault',
      factor: 0,
      badge: 'Full Catalog + 2027',
      summary: 'All 8 typefaces, icon sets & UI kits (Web + Print + App Embed included) + 2027 releases',
    },
  ] satisfies readonly LicenseScope[],

  /**
   * Hosted checkout and trial download URLs.
   * Leave any link empty ('') and its external payment/download button hides automatically.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    refundDays: 14,
    links: {
      'vault-solo': 'https://checkout.example.org/kerncraft/vault-solo',
      'vault-studio': 'https://checkout.example.org/kerncraft/vault-studio',
      'vault-company': 'https://checkout.example.org/kerncraft/vault-company',
      'vault-unlimited': 'https://checkout.example.org/kerncraft/vault-unlimited',
      'broadsheet-serif': 'https://checkout.example.org/kerncraft/broadsheet-serif',
      'gantry-grotesk': 'https://checkout.example.org/kerncraft/gantry-grotesk',
      'punchcard-mono': 'https://checkout.example.org/kerncraft/punchcard-mono',
      'keyline-24-icons': 'https://checkout.example.org/kerncraft/keyline-24-icons',
      'wayfinder-pictograms': 'https://checkout.example.org/kerncraft/wayfinder-pictograms',
      'folio-press-kit': 'https://checkout.example.org/kerncraft/folio-press-kit',
      'ledgerline-ui-kit': 'https://checkout.example.org/kerncraft/ledgerline-ui-kit',
      'specimen-grid-templates': 'https://checkout.example.org/kerncraft/specimen-grid-templates',
      'trial-pack': 'https://downloads.example.org/kerncraft/kerncraft-trial-sampler-v3.zip',
    } as Record<string, string>,
  },

  /**
   * Recommended production & proofing tools (affiliate links get rel="sponsored nofollow noopener").
   * Set array to [] to hide the workbench strip completely.
   */
  affiliateTools: [
    {
      name: 'BezierBench Contour Inspector',
      kind: 'Cubic curve & inflection linter',
      note: 'Audits off-curve handle ratios, stray extrema points and variable master compatibility before export.',
      href: 'https://tools.example.org/bezierbench',
    },
    {
      name: 'Subsetter WOFF2 CLI',
      kind: 'Static & variable font pipeline',
      note: 'Splits Latin and technical symbol unicode-range slices under 35 kB while keeping OpenType tables intact.',
      href: 'https://tools.example.org/subsetter',
    },
    {
      name: 'LoupeGrid 10x Linen Tester',
      kind: 'Achromatic glass proofing loupe',
      note: 'Etched 0.1 mm reticle for checking ink spread and 6 pt agate footnotes on uncoated cotton broadsheets.',
      href: 'https://print.example.org/loupegrid',
    },
  ],

  /** Domains in Markdown content that automatically receive rel="sponsored nofollow noopener". */
  affiliateHosts: ['tools.example.org', 'print.example.org'] as readonly string[],

  /** Contact form POST endpoint. Leave empty ('') to open a pre-filled mailto draft. */
  formEndpoint: '',

  /**
   * Optional display advertising on /journal/[slug]/ specimen essays.
   * Leave `adsenseClient` empty ('') to output zero ad scripts, zero ad slots and no /ads.txt.
   */
  ads: {
    adsenseClient: '',
    slots: {
      journal: '',
    } as Record<string, string>,
  },

  /** Default 1200×630 share image generated by `npm run og`. */
  ogImage: '/og.png',
  /** Browser theme color matching --color-paper (#F6F2E9). */
  themeColor: '#F6F2E9',
} as const;

export type Site = typeof site;

/** True while `site.url` still uses the example.com placeholder domain. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
