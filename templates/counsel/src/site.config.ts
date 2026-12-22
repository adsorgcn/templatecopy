/**
 * site.config.ts — every chambers-level setting a firm owner normally changes lives here.
 *
 * Update the firm name, live domain, intake addresses, calendar booking URL and fixed-fee
 * payment links below, then run `npm run og` and `npm run build`. Pages, SEO tags, JSON-LD,
 * robots.txt, llms.txt and ads.txt all read from this single configuration file.
 *
 * While `url` remains https://example.com every page emits `noindex, nofollow` and
 * robots.txt blocks crawlers. Switch `url` to your live domain and indexing opens automatically.
 */

export const site = {
  /** Practice / chambers short name shown in the masthead, titles and citations. */
  name: 'Alder & Vance',
  /** Editorial chambers motto shown on the home folio, footer and Open Graph plate. */
  tagline: 'Cross-border corporate, tax and dispute counsel without theatre',
  /** Default meta description (keep between 120 and 160 characters). */
  description:
    'Alder & Vance LLP is a 14-partner commercial law, cross-border tax and dispute chambers in London and Toronto. Fixed-fee stages and capped execution.',
  /** Live site origin without trailing slash. */
  url: 'https://example.com',
  /** Primary language tag used on <html lang>. */
  lang: 'en',
  /** Primary chambers address. Used on /contact/, legal notices and mailto fallback. */
  email: 'hello@example.com',
  /** Direct chambers desks shown on /contact/ and /consult/. Leave any field empty to hide it. */
  emails: {
    intake: 'conflicts@example.com',
    taxDesk: 'taxdesk@example.com',
    press: 'chambers@example.com',
    ethics: 'generalcounsel@example.com',
  },
  /** Legal entity, chambers addresses and regulatory status used across footer & disclosures. */
  company: {
    legalName: 'Alder & Vance LLP',
    address:
      '14 Bishopsgate Court, Suite 600, London EC2N 4BQ, United Kingdom · 220 Bay Street, Chambers 1800, Toronto, ON M5J 2W4, Canada',
    founded: 2014,
    chambers: [
      'London · Bishopsgate Chambers (GMT / BST)',
      'Toronto · Bay Street Chambers (EST / EDT)',
    ],
    partnersCount: 14,
    regulatoryNote:
      'Attorney & Advisory Advertising Notice: Fictional demonstration chambers created for template preview; replace with your real bar, law society or CPA licensing disclosures prior to publication.',
  },
  /** Current docket availability readout displayed in the masthead and intake desk. */
  docket: {
    term: '2027 Term Docket',
    conflictTurnaround: '24h conflict check',
    note: 'Fixed-stage corporate, tax & tribunal mandates open',
  },
  /** External directory profiles. Always opened in a new tab with rel="noopener". */
  social: [
    { label: 'Chambers Directory', href: 'https://directory.example.org/alder-vance' },
    { label: 'Tax & Treaty Index', href: 'https://tax-index.example.org/alder-vance' },
    { label: 'Arbitration Roster', href: 'https://arbitration.example.org/alder-vance' },
    { label: 'Client Briefings Feed', href: 'https://briefings.example.org/alder-vance' },
  ],
  /** Primary header navigation. */
  nav: [
    { label: 'Practices', href: '/practices/' },
    { label: 'Partners', href: '/partners/' },
    { label: 'Results', href: '/results/' },
    { label: 'Fees', href: '/fees/' },
    { label: 'Briefings', href: '/briefings/' },
    { label: 'About', href: '/about/' },
  ],
  /** Header and closing folio action buttons. */
  cta: {
    primary: { label: 'Conflict check & consult', href: '/consult/' },
    secondary: { label: 'Triage a matter', href: '/#triage' },
    fees: { label: 'Inspect fee schedules', href: '/fees/' },
  },
  /** Optional top docket notice above the masthead. Set `text` to '' to hide. */
  announcement: {
    text: 'Pillar Two & Cross-Border Holding Substance Desk — fixed-fee Phase I written opinions delivered in 6–8 business days.',
    href: '/consult/?area=tax-structuring&scope=dual-jurisdiction',
  },
  /** Footer directory columns. */
  footer: {
    blurb:
      'A 14-partner commercial law, international tax and executive dispute chambers in London and Toronto. Partner-authored memoranda, transparent stage caps and zero junior-leverage padding.',
    columns: [
      {
        title: 'Chambers',
        links: [
          { label: 'Practice groups', href: '/practices/' },
          { label: 'Partners & admissions', href: '/partners/' },
          { label: 'Representative results', href: '/results/' },
          { label: 'Fixed-fee schedules', href: '/fees/' },
          { label: 'About the chambers', href: '/about/' },
        ],
      },
      {
        title: 'Practice Groups',
        links: [
          { label: 'Corporate & Cross-Border M&A', href: '/practices/corporate-ma/' },
          { label: 'International Tax & Structuring', href: '/practices/tax-structuring/' },
          { label: 'Technology, Data & IP Licensing', href: '/practices/tech-ip-licensing/' },
          { label: 'Commercial Disputes & Arbitration', href: '/practices/commercial-disputes/' },
          { label: 'Board Governance & Executive Comp', href: '/practices/executive-governance/' },
          { label: 'Statutory & Accounting Compliance', href: '/practices/regulatory-compliance/' },
        ],
      },
      {
        title: 'Intake & Publications',
        links: [
          { label: 'Matter triage & conflict check', href: '/consult/' },
          { label: 'Client briefings & memoranda', href: '/briefings/' },
          { label: 'Briefings RSS feed', href: '/briefings/rss.xml' },
          { label: 'General correspondence', href: '/contact/' },
        ],
      },
      {
        title: 'Governance & Notices',
        links: [
          { label: 'Privacy & confidentiality', href: '/privacy/' },
          { label: 'Terms & non-reliance notice', href: '/terms/' },
          { label: 'Retainer trust & refund policy', href: '/refund/' },
        ],
      },
    ],
  },

  /**
   * Paid partner consultation / calendar booking URL from your scheduling provider.
   * When empty, consultation buttons route cleanly to /consult/?matter=partner-consultation.
   */
  bookingUrl: '',

  /**
   * Fixed-fee Phase I deposit, capped stage retainers and paid consultation checkout links.
   * Keys correspond to `id` in src/content/fees/*.json (plus `partner-consultation`).
   * Leave any link empty to fall back gracefully to /consult/?matter=<id>.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    links: {
      'phase-one-memo': '',
      'capped-execution': '',
      'counsel-retainer': '',
      'partner-consultation': '',
    } as Record<string, string>,
  },

  /** Intake & contact form POST endpoint (any HTTPS form backend). Empty = structured mailto fallback. */
  formEndpoint: '',

  /** Domains in Markdown content that should receive rel="sponsored nofollow noopener". */
  affiliateHosts: ['partner.example.org'] as readonly string[],

  /**
   * Optional AdSense monetization for /briefings/ client memoranda.
   * Leave adsenseClient empty to emit zero ad scripts, zero slots and no /ads.txt.
   */
  ads: {
    adsenseClient: '',
    slots: {
      briefings: '',
    } as Record<string, string>,
  },
} as const;

export type Site = typeof site;

/** True while `site.url` is still the example.com placeholder domain. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
