/**
 * site.config.ts — every setting a site owner normally changes lives here.
 *
 * Change the brand name, domain, emails, navigation, sponsor slot, ad client,
 * and payment checkout links below, then run `npm run build`.
 *
 * While `url` is still https://example.com every page is marked noindex and
 * robots.txt blocks crawlers. Switch `url` to your real domain and indexing
 * activates automatically.
 */

export const site = {
  /** Board name shown in the masthead, page titles, feeds, and legal pages. */
  name: 'Dayshift',
  /** Tagline used on the home page, OG share card, and footer. */
  tagline: 'Roles with a real salary and four hours of overlap',
  /** Default meta description (keep between 120 and 165 characters). */
  description:
    'Dayshift is a curated remote and hybrid job board for engineering, design, product, and data teams. Every role publishes a verified salary band and daily UTC overlap window.',
  /** Live production origin without a trailing slash. */
  url: 'https://example.com',
  /** BCP-47 language tag for <html lang>. */
  lang: 'en',
  /** Public editorial and general contact address. */
  email: 'hello@example.com',
  /** Department contact addresses. Leave any empty to hide it on /contact/. */
  emails: {
    employers: 'employers@example.com',
    support: 'support@example.com',
    press: 'press@example.com',
  },
  /** Legal entity shown in the footer, structured data, and legal policies. */
  company: {
    legalName: 'Dayshift Press LLC',
    address: '218 Dockside Way, Suite 4B, Burlington, VT 05401, United States',
    founded: 2024,
  },
  /** Default visitor baseline on the Salary & Timezone Horizon Instrument. */
  horizonDefaults: {
    minSalaryK: 140,
    utcOffset: -5,
    scaleMinK: 90,
    scaleMaxK: 240,
  },
  /** Primary navigation links. */
  nav: [
    { label: 'Roles', href: '/jobs/' },
    { label: 'Companies', href: '/companies/' },
    { label: 'Salaries', href: '/salaries/' },
    { label: 'Dispatches', href: '/blog/' },
    { label: 'About', href: '/about/' },
  ],
  /** Header and closing employer calls to action. */
  cta: {
    primary: { label: 'Post a role · $299', href: '/post-a-job/' },
    secondary: { label: 'Explore roles', href: '/jobs/' },
  },
  /** Thin status strip above the header. Set `text` to '' to hide. */
  announcement: {
    text: '2026 Pay-Band Index published — P25 to P90 remote benchmarks across 16 role levels.',
    href: '/salaries/',
  },
  /** External social profiles. External links automatically open in a new tab. */
  social: [
    { label: 'X', href: 'https://social.example.org/dayshift' },
    { label: 'LinkedIn', href: 'https://network.example.org/company/dayshift' },
    { label: 'Mastodon', href: 'https://fedi.example.org/@dayshift' },
  ],
  /** Footer link columns. */
  footer: {
    blurb:
      'A nocturnal departure board for remote and hybrid teams. Every listing states a verified base salary band, core UTC hours, and a no-ghosting hiring timeline.',
    columns: [
      {
        title: 'Departure Board',
        links: [
          { label: 'All open roles', href: '/jobs/' },
          { label: 'Hiring companies', href: '/companies/' },
          { label: 'Salary benchmarks', href: '/salaries/' },
          { label: 'Post a role', href: '/post-a-job/' },
        ],
      },
      {
        title: 'Disciplines',
        links: [
          { label: 'Engineering', href: '/jobs/?field=engineering' },
          { label: 'Design', href: '/jobs/?field=design' },
          { label: 'Product', href: '/jobs/?field=product' },
          { label: 'Data', href: '/jobs/?field=data' },
        ],
      },
      {
        title: 'Editorial',
        links: [
          { label: 'Hiring dispatches', href: '/blog/' },
          { label: 'About Dayshift', href: '/about/' },
          { label: 'Contact desk', href: '/contact/' },
          { label: 'RSS feed', href: '/blog/rss.xml' },
        ],
      },
      {
        title: 'Policies',
        links: [
          { label: 'Privacy policy', href: '/privacy/' },
          { label: 'Terms of service', href: '/terms/' },
          { label: 'Refund policy', href: '/refund/' },
        ],
      },
    ],
  },

  /**
   * Paid job postings and employer packs.
   * Paste hosted checkout URLs (Stripe Payment Links, Lemon Squeezy, Paddle, etc.)
   * into `links`. Leave a link empty ('') and that tier's payment button stays hidden,
   * routing employers to the draft submission form / email invoice flow instead.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    links: {
      standard: '',
      pinned: '',
      pack: '',
    } as Record<string, string>,
    tiers: [
      {
        id: 'standard',
        code: 'BERTH-01',
        name: 'Standard Listing',
        price: 299,
        unit: 'per role · 30 days live',
        summary: 'Full verified departure row, interactive UTC overlap strip, and inclusion in RSS & search indexing.',
        features: [
          '30 days on the main departure board',
          'Verified pay-band gauge & 24-hour UTC overlap clock',
          'Company profile page with geometric SVG mark',
          'Google Jobs (JobPosting) structured data',
        ],
        featured: false,
      },
      {
        id: 'pinned',
        code: 'BERTH-02',
        name: 'Pinned + Dispatch',
        price: 449,
        unit: 'per role · 30 days live',
        summary: 'Pinned to the top departure bay for 14 days and featured in the weekly email dispatch to subscribers.',
        features: [
          'Everything in Standard Listing',
          '14 days pinned to home page & top of /jobs/',
          'Highlighted berth with transparent Pinned indicator',
          'Featured callout in one weekly reader dispatch',
        ],
        featured: true,
      },
      {
        id: 'pack',
        code: 'FLEET-04',
        name: 'Four-Role Hiring Pack',
        price: 990,
        unit: '4 roles · valid 6 months',
        summary: 'Built for growing remote teams hiring across engineering, design, product, and data over two quarters.',
        features: [
          '4 role credits usable anytime within 6 months',
          'Includes 2 Pinned + Dispatch upgrades',
          'Priority 4-hour editorial pay-band verification',
          'Dedicated hiring culture spotlight on /companies/',
        ],
        featured: false,
      },
    ],
  },

  /**
   * Optional sponsor slot shown on /jobs/ and /blog/.
   * Leave `name` or `href` empty ('') and the sponsor banner is completely hidden.
   */
  sponsor: {
    name: '',
    tagline: '',
    href: '',
    cta: 'Learn more',
  },

  /** Domains automatically marked rel="sponsored nofollow noopener" inside Markdown. */
  affiliateHosts: ['partner.example.org', 'sponsor.example.org'] as string[],

  /** Form submission endpoints. Leave empty ('') to fall back cleanly to mailto:. */
  forms: {
    postJob: '',
    contact: '',
    newsletter: '',
  },

  /**
   * Optional Google AdSense integration.
   * Leave `adsenseClient` empty ('') and zero ad scripts, slots, or /ads.txt are output.
   */
  ads: {
    adsenseClient: '',
    slots: {
      article: '',
      salaries: '',
    } as Record<string, string>,
  },
} as const;

export type Site = typeof site;

/** True while `site.url` still points at example.com (forces noindex + robots Disallow). */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
