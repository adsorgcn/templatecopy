/**
 * site.config.ts — every studio-level setting a site owner normally changes lives here.
 *
 * Update the studio name, live domain, emails, booking URL and checkout links below,
 * then run `npm run build`. Pages, SEO tags, structured data, robots.txt, llms.txt
 * and ads.txt all read from this single file.
 *
 * While `url` remains https://example.com every page emits `noindex, nofollow` and
 * robots.txt blocks crawlers. Switch `url` to your live domain and indexing opens up.
 */

export const site = {
  /** Studio / consultancy name shown in the masthead, page titles and legal pages. */
  name: 'Plumbline',
  /** Architectural motto shown in the home title, footer and Open Graph plate. */
  tagline: 'Work measured twice, shipped once',
  /** Default meta description (keep between 120 and 160 characters). */
  description:
    'Plumbline is a product engineering, brand systems and conversion studio in Zurich and Montreal. Fixed scopes, architectural specifications and measured outcomes.',
  /** Live site origin without trailing slash. */
  url: 'https://example.com',
  /** Primary language tag used on <html lang>. */
  lang: 'en',
  /** Primary intake address. Used on /contact/, legal pages and mailto fallback. */
  email: 'hello@example.com',
  /** Direct studio desks shown on /contact/. Leave any field empty to hide it. */
  emails: {
    newBusiness: 'briefs@example.com',
    press: 'press@example.com',
    legal: 'legal@example.com',
  },
  /** Legal entity and studio locations used in the footer, structured data and contracts. */
  company: {
    legalName: 'Plumbline Studio Ltd.',
    address: 'Hardturmstrasse 161, 8005 Zurich, Switzerland · 4200 Saint-Laurent Blvd, Suite 408, Montreal, QC H2W 2R2, Canada',
    founded: 2021,
    studios: ['Zurich · CET (UTC+1)', 'Montreal · EST (UTC−5)'],
    teamSize: 9,
  },
  /** Current engagement capacity ledger shown in the masthead and contact intake. */
  availability: {
    quarter: 'Q2 2027',
    slotsOpen: 2,
    note: '2 fixed-scope slots open',
  },
  /** External profiles. Always opened in a new tab with rel="noopener". */
  social: [
    { label: 'Code Repository', href: 'https://code.example.org/plumbline' },
    { label: 'Studio Directory', href: 'https://network.example.org/company/plumbline' },
    { label: 'Dispatches', href: 'https://social.example.org/plumbline' },
    { label: 'Design Index', href: 'https://folio.example.org/plumbline' },
  ],
  /** Primary header navigation. */
  nav: [
    { label: 'Work', href: '/work/' },
    { label: 'Services', href: '/services/' },
    { label: 'Pricing', href: '/pricing/' },
    { label: 'Journal', href: '/journal/' },
    { label: 'About', href: '/about/' },
  ],
  /** Header and closing action buttons. */
  cta: {
    primary: { label: 'Scope a project', href: '/#caliper' },
    secondary: { label: 'Send a brief', href: '/contact/' },
    audit: { label: 'Book a redline audit', href: '/pricing/' },
  },
  /** Optional top ledger notice above the masthead. Set `text` to '' to hide. */
  announcement: {
    text: 'Q2 2027 schedule open — two fixed-scope design & engineering slots remaining.',
    href: '/pricing/#caliper',
  },
  /** Footer directory columns. */
  footer: {
    blurb:
      'A nine-person product engineering, brand systems and conversion studio in Zurich and Montreal. Senior principals on the tools, zero hourly billing.',
    columns: [
      {
        title: 'Practice',
        links: [
          { label: 'Selected work', href: '/work/' },
          { label: 'Capabilities', href: '/services/' },
          { label: 'Pricing & retainers', href: '/pricing/' },
          { label: 'Scope caliper', href: '/pricing/#caliper' },
        ],
      },
      {
        title: 'Capabilities',
        links: [
          { label: 'Brand & Design Systems', href: '/services/design-systems/' },
          { label: 'Marketing & Editorial Sites', href: '/services/marketing-sites/' },
          { label: 'Product UI Engineering', href: '/services/product-engineering/' },
          { label: 'Conversion & Speed Audits', href: '/services/conversion-audits/' },
        ],
      },
      {
        title: 'Studio',
        links: [
          { label: 'About & principals', href: '/about/' },
          { label: 'Engineering journal', href: '/journal/' },
          { label: 'RSS feed', href: '/journal/rss.xml' },
          { label: 'Project intake', href: '/contact/' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy policy', href: '/privacy/' },
          { label: 'Terms of engagement', href: '/terms/' },
          { label: 'Refund & cancellation', href: '/refund/' },
        ],
      },
    ],
  },

  /**
   * Paid discovery / calendar booking link from your scheduling provider.
   * When empty, discovery buttons route cleanly to /contact/?scope=discovery-call.
   */
  bookingUrl: '',

  /**
   * Productized audit, fixed-scope deposit and monthly retainer payment links.
   * Keys correspond to `id` in src/content/plans/*.json.
   * Leave any link empty to fall back gracefully to /contact/?scope=<id>.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    links: {
      audit: '',
      sprint: '',
      retainer: '',
    } as Record<string, string>,
  },

  /** Contact form POST endpoint (any HTTPS form backend). Empty = mailto fallback. */
  formEndpoint: '',

  /** Domains in Markdown content that should receive rel="sponsored nofollow noopener". */
  affiliateHosts: ['partner.example.org'] as readonly string[],

  /**
   * Optional AdSense monetization for /journal/ essays.
   * Leave adsenseClient empty to emit zero ad scripts, zero slots and no /ads.txt.
   */
  ads: {
    adsenseClient: '',
    slots: {
      journal: '',
    } as Record<string, string>,
  },
} as const;

export type Site = typeof site;

/** True while `site.url` is still the example.com placeholder domain. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
