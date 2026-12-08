/**
 * site.config.ts — every setting a site owner normally changes lives here.
 *
 * Change the name, the web address, the emails and the payment links below,
 * then run `npm run build`. Pages, SEO tags, robots.txt, llms.txt and ads.txt
 * all read from this one file.
 *
 * While `url` is still https://example.com every page is marked noindex and
 * robots.txt blocks crawlers. Put your real domain in and indexing turns on.
 */

export const site = {
  /** Product / company name shown in the header, titles and legal pages. */
  name: 'Lampwright',
  /** Short line used on the home page title and in share cards. */
  tagline: 'Answers, with the lights on',
  /** Default meta description (keep it 120–160 characters). */
  description:
    'Lampwright reads your docs, tickets and threads, then answers questions in plain English with every sentence traced back to the page it came from.',
  /** Your live address, no trailing slash. */
  url: 'https://example.com',
  /** Language of the site (used on <html lang>). */
  lang: 'en',
  /** Main contact address. Used on contact, legal pages and as form fallback. */
  email: 'hello@example.com',
  /** Extra addresses shown on the contact page. Leave a value empty to hide it. */
  emails: {
    sales: 'sales@example.com',
    support: 'support@example.com',
    security: 'security@example.com',
  },
  /** Legal entity, used in the footer and the legal pages. */
  company: {
    legalName: 'Lampwright Labs, Inc.',
    address: '410 Harbour Street, Suite 6, Portland, OR 97204, United States',
    founded: 2023,
  },
  /** Social profiles. External links always open in a new tab. */
  social: [
    { label: 'X', href: 'https://social.example.org/lampwright' },
    { label: 'LinkedIn', href: 'https://network.example.org/company/lampwright' },
    { label: 'GitHub', href: 'https://code.example.org/lampwright' },
    { label: 'YouTube', href: 'https://video.example.org/@lampwright' },
  ],
  /** Top navigation. */
  nav: [
    { label: 'Product', href: '/#features' },
    { label: 'Integrations', href: '/integrations/' },
    { label: 'Customers', href: '/customers/' },
    { label: 'Pricing', href: '/pricing/' },
    { label: 'Changelog', href: '/changelog/' },
    { label: 'Blog', href: '/blog/' },
  ],
  /** Buttons on the right of the header and in the closing call to action. */
  cta: {
    primary: { label: 'Start free', href: '/signup/' },
    secondary: { label: 'Sign in', href: '/signin/' },
    sales: { label: 'Talk to sales', href: '/contact/?topic=sales' },
  },
  /** Thin bar above the header. Set `text` to '' to hide it. */
  announcement: {
    text: 'New: answers now cite the exact line inside spreadsheets.',
    href: '/changelog/spreadsheet-line-citations/',
  },
  /** Footer link columns. */
  footer: {
    blurb: 'An answer engine for teams who want to see where every answer came from.',
    columns: [
      {
        title: 'Product',
        links: [
          { label: 'How it works', href: '/#workflow' },
          { label: 'Pricing', href: '/pricing/' },
          { label: 'Integrations', href: '/integrations/' },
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
        title: 'Support',
        links: [
          { label: 'Help center', href: '/help/' },
          { label: 'Sign in', href: '/signin/' },
          { label: 'Status', href: 'https://status.example.org/lampwright' },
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
   * Payments. Paste the checkout links from your payment provider here.
   * Keys must match the `id` of a plan in src/content/plans/.
   * An empty link falls back to the sign-up page with the plan pre-selected.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    links: {
      starter: { monthly: '', annual: '' },
      team: { monthly: '', annual: '' },
      enterprise: { monthly: '', annual: '' },
    } as Record<string, { monthly: string; annual: string }>,
  },

  /**
   * Accounts. Where the sign-in and sign-up forms send their data
   * (your app's login endpoint). Empty = the form shows a friendly notice
   * and points people to the main email instead.
   */
  app: {
    signinAction: '',
    signupAction: '',
  },

  /** Contact form endpoint (any form backend). Empty = the form opens the visitor's mail app. */
  formEndpoint: '',

  /**
   * Advertising. Leave adsenseClient empty and no ad code is output at all.
   * Fill it (for example 'ca-pub-0000000000000000') to load the ad script,
   * render the ad slots and generate /ads.txt.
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
