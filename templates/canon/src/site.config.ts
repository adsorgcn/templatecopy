export interface NavItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: NavItem[];
}

export const site = {
  /** Brand manual or design-system portal title */
  name: 'Northstar Manual',
  /** One-line positioning statement rendered in hero, footer, and OG share plate */
  tagline: 'Identity, tokens, voice and press assets for Meridian Transit',
  /** Default meta description (120–160 chars recommended) */
  description:
    'Living brand guidelines, WCAG-verified color tokens, geometric compass-arrow logomark specs, wayfinding typography, and press kits for Meridian Transit.',
  /**
   * Canonical production URL without trailing slash.
   * While left as 'https://example.com', BaseHead outputs noindex/nofollow and robots.txt disallows crawling.
   */
  url: 'https://example.com',
  lang: 'en',
  email: 'standards@example.com',
  emails: {
    governance: 'governance@example.com',
    press: 'pressroom@example.com',
    legal: 'legal@example.com',
  },
  company: {
    legalName: 'Meridian Transit Identity & Design Standards Office',
    operatorName: 'Meridian Transit',
    address: 'Pier 14 Wayfinding Annex, 480 Harborfront Walk, Northhaven, NH 03801',
    founded: 2019,
    edition: 'Edition 2.4 · Exhibition & Concourse Standard',
    networkScope: '4 Rail Corridors · 6 Ferry Crossings · 82 Stations',
  },
  statusBadge: {
    version: 'STD v2.4.0',
    note: 'WCAG 2.1 AA/AAA · W3C Token Parity',
  },
  announcement: {
    text: 'Standard v2.4 published — Harbor Cobalt ferry hull tokens & bilingual concourse departure boards',
    href: '/changelog/v2-4-harbor-wayfinding-tokens/',
  },
  nav: [
    { label: 'Overview', href: '/' },
    { label: 'Logo', href: '/logo/' },
    { label: 'Color', href: '/color/' },
    { label: 'Typography', href: '/typography/' },
    { label: 'Grid & Motion', href: '/grid-and-motion/' },
    { label: 'Voice', href: '/voice/' },
    { label: 'Downloads', href: '/downloads/' },
    { label: 'Changelog', href: '/changelog/' },
  ] satisfies NavItem[],
  cta: {
    primary: { label: 'Press & Asset Kits', href: '/downloads/' },
    secondary: { label: 'Brand Review Desk', href: '/contact/' },
  },
  social: [
    { label: 'Token Git Archive', href: 'https://git.example.org/meridian-transit/northstar-tokens' },
    { label: 'Wayfinding Plates', href: 'https://archive.example.org/meridian-wayfinding' },
    { label: 'Pressroom Wire', href: 'https://press.example.org/meridian-transit' },
  ] satisfies NavItem[],
  footer: {
    blurb:
      'Canonical visual identity, MT-Coat physical finish tolerances, W3C design tokens, and multimodal wayfinding rules maintained by the Meridian Transit Identity & Design Standards Office.',
    columns: [
      {
        title: 'Chapters',
        links: [
          { label: '01 · Logo & Clear Space', href: '/logo/' },
          { label: '02 · Color & MT-Coat Tokens', href: '/color/' },
          { label: '03 · Wayfinding Typography', href: '/typography/' },
          { label: '04 · Grid, Proportion & Motion', href: '/grid-and-motion/' },
          { label: '05 · Editorial & Operational Voice', href: '/voice/' },
        ],
      },
      {
        title: 'Assets & Releases',
        links: [
          { label: 'Press Kits & Partner Licenses', href: '/downloads/' },
          { label: 'Design-System Changelog', href: '/changelog/' },
          { label: 'Changelog RSS Feed', href: '/changelog/rss.xml' },
          { label: 'Submit Brand Review', href: '/contact/' },
        ],
      },
      {
        title: 'Standards Office',
        links: [
          { label: 'About Northstar Manual', href: '/about/' },
          { label: 'Privacy Policy', href: '/privacy/' },
          { label: 'Terms of Use', href: '/terms/' },
          { label: 'License & Refund Policy', href: '/refund/' },
        ],
      },
    ] satisfies FooterColumn[],
  },
  payments: {
    currency: 'USD',
    symbol: '$',
    /**
     * Hosted checkout URLs (Stripe Payment Links, Lemon Squeezy, Paddle, etc.) keyed by license tier id.
     * Leave empty ('') to hide external checkout buttons or route inquiries cleanly to /contact/?tier=<id>.
     */
    links: {
      'vendor-ui-kit': '',
      'signage-cad-suite': '',
      'enterprise-oem-seat': '',
    } as Record<string, string>,
  },
  /** Optional POST endpoint for the brand review & license request form on /contact/. Empty falls back to mailto. */
  formEndpoint: '',
  /** External hostnames in Markdown that should automatically receive rel="sponsored nofollow noopener". */
  affiliateHosts: ['partner.example.org'] as string[],
  ads: {
    /** Google AdSense publisher ID (e.g. 'ca-pub-0000000000000000'). Leave empty for zero ad scripts and no /ads.txt. */
    adsenseClient: '',
    slots: {
      changelog: '',
    },
  },
} as const;

export type SiteConfig = typeof site;
export const isDemoDomain = site.url === 'https://example.com';
