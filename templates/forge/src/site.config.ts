/**
 * site.config.ts — every plant-level setting an owner changes lives in this file.
 *
 * Edit the factory brand name, live domain, desk emails, sample-kit checkout links
 * and RFQ form endpoint below, then run `npm run og` and `npm run build`.
 *
 * While `url` remains https://example.com every page outputs `noindex, nofollow`
 * and robots.txt blocks crawlers. Switch `url` to your live domain to open indexing.
 */

export const site = {
  /** Factory / OEM brand name displayed in the masthead, page titles and legal sheets. */
  name: 'Kestrel Works',
  /** Technical motto displayed on the home page, footer and Open Graph title block. */
  tagline: 'Precision CNC housings and sealed actuators, machined to print',
  /** Default meta description (keep between 120 and 160 characters). */
  description:
    'Kestrel Works manufactures 5-axis CNC housings, sealed rotary actuators and OEM hardware assemblies. Prototype lots from 25 pcs with serialized CMM reports.',
  /** Live site origin without trailing slash. */
  url: 'https://example.com',
  /** Primary language tag used on <html lang>. */
  lang: 'en',
  /** Primary inquiry address used on /contact/, legal pages and mailto fallback. */
  email: 'hello@example.com',
  /** Direct engineering & export desks shown on /contact/. Leave any field empty to hide it. */
  emails: {
    rfq: 'rfq@example.com',
    quality: 'quality@example.com',
    logistics: 'logistics@example.com',
    legal: 'legal@example.com',
  },
  /** Legal entity, plant floor specifications and export corridors. */
  company: {
    legalName: 'Kestrel Industrial Co., Ltd.',
    address: 'Bay 14, Harbor Precision Industrial Park, Coastal Zone 315800 · EU Dispatch Desk: Havenweg 42, 3089 Rotterdam',
    founded: 2014,
    floorArea: '6,800 m²',
    machines: 26,
    corridors: ['EXW / FCA Coastal Port', 'DAP / DDP North America & EU'],
  },
  /** Live spindle & dispatch window shown in the masthead and RFQ desk. */
  capacity: {
    bay: '5-Axis Bay B2',
    prototypeLead: '9 business days',
    note: '25-pc prototype lots · 9d Ex-Works',
  },
  /** External trade directories & CAD repositories. Always opened in a new tab with rel="noopener". */
  social: [
    { label: 'STEP CAD Vault', href: 'https://cad.example.org/kestrel-works' },
    { label: 'Trade Directory', href: 'https://suppliers.example.org/kestrel-industrial' },
    { label: 'Metrology Archive', href: 'https://metrology.example.org/kestrel-works' },
    { label: 'Plant Dispatches', href: 'https://updates.example.org/kestrel-works' },
  ],
  /** Primary header navigation. */
  nav: [
    { label: 'Products', href: '/products/' },
    { label: 'Capabilities', href: '/capabilities/' },
    { label: 'Quality Lab', href: '/quality/' },
    { label: 'DFM Notes', href: '/notes/' },
    { label: 'About', href: '/about/' },
  ],
  /** Masthead and closing action buttons. */
  cta: {
    primary: { label: 'Configure & RFQ', href: '/rfq/' },
    secondary: { label: 'Sample Kits', href: '/rfq/#sample-kits' },
  },
  /** Optional top spindle availability strip above the masthead. Set `text` to '' to hide. */
  announcement: {
    text: '5-axis spindle window open — 25-pc first-article lots ship Ex-Works in 9 business days with CMM report.',
    href: '/rfq/',
  },
  /** Footer directory columns. */
  footer: {
    blurb:
      'OEM & ODM 5-axis CNC machining, high-pressure die-casting post-machining and IP68 actuator sub-assemblies. Built to customer 2D GD&T prints and STEP models.',
    columns: [
      {
        title: 'Assemblies',
        links: [
          { label: 'All OEM Assemblies', href: '/products/' },
          { label: 'KW-408 Rotary Actuator', href: '/products/kw-408-rotary-actuator/' },
          { label: 'KW-512 Telemetry Housing', href: '/products/kw-512-telemetry-enclosure/' },
          { label: 'KW-630 Skived Cold-Plate', href: '/products/kw-630-thermal-coldplate/' },
        ],
      },
      {
        title: 'Manufacturing',
        links: [
          { label: '5-Axis Machine Park', href: '/capabilities/' },
          { label: 'Alloy & Finish Matrix', href: '/capabilities/#alloys' },
          { label: 'CMM Quality Lab', href: '/quality/' },
          { label: 'Export Crating Standard', href: '/quality/#packaging' },
        ],
      },
      {
        title: 'Procurement',
        links: [
          { label: 'BOM & Print RFQ Desk', href: '/rfq/' },
          { label: 'Engineering Sample Kits', href: '/rfq/#sample-kits' },
          { label: 'DFM Application Notes', href: '/notes/' },
          { label: 'Notes RSS Feed', href: '/notes/rss.xml' },
        ],
      },
      {
        title: 'Company & Terms',
        links: [
          { label: 'Plant & Engineers', href: '/about/' },
          { label: 'Export Contact Desks', href: '/contact/' },
          { label: 'Privacy Policy', href: '/privacy/' },
          { label: 'Terms of Supply', href: '/terms/' },
          { label: 'Sample & Tooling Refund', href: '/refund/' },
        ],
      },
    ],
  },

  /**
   * Direct checkout links for physical Engineering Sample Kits.
   * Keys correspond to `id` in src/content/kits/*.json.
   * When left empty, sample-kit buttons fall back cleanly to /rfq/?kit=<id>.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    links: {
      'actuator-kit': '',
      'enclosure-kit': '',
      'alloy-swatch': '',
    } as Record<string, string>,
  },

  /** RFQ & contact form POST endpoint (any HTTPS webhook or form handler). Empty = structured mailto fallback. */
  formEndpoint: '',

  /** Domains in Markdown prose that receive rel="sponsored nofollow noopener". */
  affiliateHosts: ['partner.example.org'] as readonly string[],

  /**
   * Optional AdSense monetization on /notes/[slug]/ DFM application notes.
   * Leave adsenseClient empty to emit zero ad scripts, zero ad slots and no /ads.txt.
   */
  ads: {
    adsenseClient: '',
    slots: {
      notes: '',
    } as Record<string, string>,
  },
} as const;

export type Site = typeof site;

/** True while `site.url` is still the example.com placeholder domain. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
