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
  name: 'Watchpost',
  /** Editorial line used in the home page title and OG share card. */
  tagline: 'Uptime probes, incident timelines and live compliance evidence in one room',
  /** Default meta description (120–160 characters). */
  description:
    'Watchpost pairs quorum-verified multi-region uptime monitoring with honest public status pages and a continuous security compliance Trust Center.',
  /** Live site origin without trailing slash. */
  url: 'https://example.com',
  /** Document language used on <html lang>. */
  lang: 'en',
  /** Primary contact address used on legal pages and as form fallback. */
  email: 'hello@example.com',
  /** Department addresses shown on /contact/ and /trust/. Leave empty to hide a channel. */
  emails: {
    sales: 'sales@example.com',
    support: 'support@example.com',
    security: 'security@example.com',
  },
  /** Registered legal entity used in the footer, structured data and policies. */
  company: {
    legalName: 'Watchpost Telemetry Inc.',
    address: '415 Harbor Watch Way, Suite 600, Seattle, WA 98101, United States',
    founded: 2023,
  },
  /** External profiles; outbound links always open in a new tab. */
  social: [
    { label: 'Dispatches', href: 'https://social.example.org/watchpost' },
    { label: 'Probe CLI', href: 'https://code.example.org/watchpost' },
    { label: 'ASN Looking Glass', href: 'https://probes.example.org/watchpost' },
  ],
  /** Top navigation bar links. */
  nav: [
    { label: 'Product', href: '/#capabilities' },
    { label: 'Status', href: '/status/' },
    { label: 'Trust Center', href: '/trust/' },
    { label: 'Pricing', href: '/pricing/' },
    { label: 'Changelog', href: '/changelog/' },
    { label: 'Blog', href: '/blog/' },
  ],
  /** Header and closing CTA actions. */
  cta: {
    primary: { label: 'Deploy probes', href: '/signup/' },
    secondary: { label: 'Sign in', href: '/signin/' },
    sales: { label: 'Request enterprise briefing', href: '/contact/?topic=sales' },
  },
  /** Top announcement strip. Set `text` to '' to hide it. */
  announcement: {
    text: 'Release v3.8: Deterministic 3-of-5 BGP quorum filter & live sub-processor RSS diffs.',
    href: '/changelog/deterministic-bgp-quorum-filter/',
  },
  /** Footer summary and link columns. */
  footer: {
    blurb:
      'Quorum-verified synthetic monitoring, public incident chronologies and continuous security Trust Centers for infrastructure teams.',
    columns: [
      {
        title: 'Platform',
        links: [
          { label: 'Probe capabilities', href: '/#capabilities' },
          { label: 'Live Status Page', href: '/status/' },
          { label: 'Trust Center', href: '/trust/' },
          { label: 'Pricing & SLA calculator', href: '/pricing/' },
        ],
      },
      {
        title: 'Engineering',
        links: [
          { label: 'Changelog', href: '/changelog/' },
          { label: 'Reliability blog', href: '/blog/' },
          { label: 'Changelog RSS', href: '/changelog/rss.xml' },
          { label: 'Blog RSS', href: '/blog/rss.xml' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About', href: '/about/' },
          { label: 'Contact', href: '/contact/' },
          { label: 'Request audit report', href: '/contact/?topic=security' },
          { label: 'Sign in', href: '/signin/' },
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
      starter: { monthly: '', annual: '' },
      quorum: { monthly: '', annual: '' },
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
   * on reliability blog posts and generates `/ads.txt`.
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
