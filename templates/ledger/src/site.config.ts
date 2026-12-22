/**
 * site.config.ts — every site-wide setting lives in this single file.
 *
 * Update the brand name, domain, contact emails, payment links and optional
 * AdSense ID below, then run `npm run og && npm run build`.
 *
 * While `url` remains `https://example.com`, every page outputs `noindex`
 * and `/robots.txt` blocks crawlers. Changing `url` to your live domain
 * automatically enables search indexing.
 */

export const site = {
  /** Product / brand name shown in the header, titles and legal pages. */
  name: 'Clearbook',
  /** Editorial line used in the home page title and OG share card. */
  tagline: 'Every cent accounted for before the webhook lands',
  /** Default meta description (120–160 characters). */
  description:
    'Clearbook is a programmable multi-currency billing, tax split and double-entry ledger API that balances every transaction to the cent in real time.',
  /** Live site origin without trailing slash. */
  url: 'https://example.com',
  /** Document language used on <html lang>. */
  lang: 'en',
  /** Primary contact address used on legal pages and as form fallback. */
  email: 'hello@example.com',
  /** Department addresses shown on /contact/. Leave empty to hide a channel. */
  emails: {
    sales: 'sales@example.com',
    support: 'support@example.com',
    security: 'security@example.com',
  },
  /** Registered legal entity used in the footer, structured data and policies. */
  company: {
    legalName: 'Clearbook Systems, Inc.',
    address: '280 Threadneedle Way, Floor 4, Boston, MA 02110, United States',
    founded: 2023,
  },
  /** External profiles; outbound links always open in a new tab. */
  social: [
    { label: 'Dispatches', href: 'https://social.example.org/clearbook' },
    { label: 'Open SDKs', href: 'https://code.example.org/clearbook' },
    { label: 'System status', href: 'https://status.example.org/clearbook' },
  ],
  /** Top navigation bar links. */
  nav: [
    { label: 'Product', href: '/#features' },
    { label: 'API Reference', href: '/reference/' },
    { label: 'Customers', href: '/customers/' },
    { label: 'Pricing', href: '/pricing/' },
    { label: 'Changelog', href: '/changelog/' },
    { label: 'Blog', href: '/blog/' },
  ],
  /** Header and closing CTA actions. */
  cta: {
    primary: { label: 'Start sandbox', href: '/signup/' },
    secondary: { label: 'Sign in', href: '/signin/' },
    sales: { label: 'Talk to sales', href: '/contact/?topic=sales' },
  },
  /** Top announcement strip. Set `text` to '' to hide it. */
  announcement: {
    text: 'Release v2.14: Multi-leg FX escrow holds now settle atomically across 38 currencies.',
    href: '/changelog/atomic-fx-escrow-holds/',
  },
  /** Footer summary and link columns. */
  footer: {
    blurb:
      'Programmable double-entry ledger, jurisdiction tax splits and real-time settlement APIs for software teams.',
    columns: [
      {
        title: 'Product',
        links: [
          { label: 'How it reconciles', href: '/#architecture' },
          { label: 'API Reference', href: '/reference/' },
          { label: 'Pricing', href: '/pricing/' },
          { label: 'Changelog', href: '/changelog/' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About', href: '/about/' },
          { label: 'Customers', href: '/customers/' },
          { label: 'Blog', href: '/blog/' },
          { label: 'Contact', href: '/contact/' },
        ],
      },
      {
        title: 'Developers',
        links: [
          { label: 'Sandbox keys', href: '/signup/' },
          { label: 'Sign in', href: '/signin/' },
          { label: 'Blog RSS', href: '/blog/rss.xml' },
          { label: 'System status', href: 'https://status.example.org/clearbook' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy', href: '/privacy/' },
          { label: 'Terms', href: '/terms/' },
          { label: 'Refunds', href: '/refund/' },
        ],
      },
    ],
  },

  /**
   * Payments. Paste hosted checkout links from your billing provider here.
   * Keys must match the `id` field of each plan in `src/content/plans/*.json`.
   * Empty links fall back to `/signup/?plan=<id>&billing=<cycle>`.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    links: {
      sandbox: { monthly: '', annual: '' },
      growth: { monthly: '', annual: '' },
      enterprise: { monthly: '', annual: '' },
    } as Record<string, { monthly: string; annual: string }>,
  },

  /**
   * Account form endpoints. When empty, submitting /signin/ or /signup/ displays
   * an inline status message pointing visitors to the contact page.
   */
  app: {
    signinAction: '',
    signupAction: '',
  },

  /** Contact form POST endpoint. Empty falls back to `mailto:`. */
  formEndpoint: '',

  /** Hosts in Markdown links that automatically receive `rel="sponsored nofollow noopener"`. */
  affiliateHosts: ['partner.example.org'] as string[],

  /**
   * Display advertising. Leave `adsenseClient` empty to emit zero ad scripts or slots.
   * Setting `adsenseClient` (e.g. 'ca-pub-0000000000000000') enables `AdSlot.astro`
   * on blog posts and generates `/ads.txt`.
   */
  ads: {
    adsenseClient: '',
    slots: {
      article: '',
    } as Record<string, string>,
  },
} as const;

export type Site = typeof site;

/** True while the site still uses the placeholder domain. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
