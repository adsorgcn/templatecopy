/**
 * site.config.ts — every facility-level setting a club or studio owner changes lives here.
 *
 * Update the club name, live domain, emails, trial booking URL and membership payment links
 * below, then run `npm run og && npm run build`. Pages, SEO tags, structured data,
 * robots.txt, llms.txt and ads.txt all read from this single file.
 *
 * While `url` remains https://example.com every page emits `noindex, nofollow` and
 * robots.txt blocks crawlers. Switch `url` to your live domain and indexing opens up.
 */

export const site = {
  /** Gym / studio name shown in the masthead, page titles and legal pages. */
  name: 'Iron & Cadence',
  /** Training motto shown in the home title, footer and Open Graph share plate. */
  tagline: 'Measured strength, reformer mobility and coached small groups',
  /** Default meta description (keep between 120 and 160 characters). */
  description:
    'Iron & Cadence is a coached barbell strength, reformer mobility and Zone-2 conditioning club. Capped small groups, calibrated bays and measured tempo.',
  /** Live site origin without trailing slash. */
  url: 'https://example.com',
  /** Primary language tag used on <html lang>. */
  lang: 'en',
  /** Primary front-desk intake address. Used on /contact/, policies and mailto fallback. */
  email: 'desk@example.com',
  /** Direct studio desks shown on /contact/. Leave any field empty to hide it. */
  emails: {
    coaching: 'coaching@example.com',
    memberships: 'memberships@example.com',
    legal: 'legal@example.com',
  },
  /** Legal entity, physical facility address, hours and bay directory. */
  company: {
    legalName: 'Iron & Cadence Athletic Club Ltd.',
    address: 'Bay 04, 1140 NW Flanders St, Portland, OR 97209, United States',
    founded: 2022,
    hours: 'Mon–Fri 05:45–21:00 · Sat–Sun 07:00–17:30',
    bays: [
      'Bay A · Barbell Platforms (Cap 10)',
      'Bay B · Reformer Carriages (Cap 8)',
      'Bay C · Threshold Erg Deck (Cap 10)',
      'Bay D · Thermal & Breath Lab (Cap 8)',
    ],
    coachCount: 5,
  },
  /** Active mesocycle & coaching ratio notice shown in the masthead and intake sheet. */
  floorStatus: {
    cycle: 'Cycle 14 · Winter Block',
    note: '1:10 barbell · 1:8 reformer cap',
  },
  /** External profiles. Always opened in a new tab with rel="noopener". */
  social: [
    { label: 'Training Log', href: 'https://social.example.org/ironandcadence' },
    { label: 'Movement Library', href: 'https://video.example.org/ironandcadence' },
    { label: 'Athletic Directory', href: 'https://athletics.example.org/clubs/iron-and-cadence' },
  ],
  /** Primary header navigation. */
  nav: [
    { label: 'Schedule', href: '/schedule/' },
    { label: 'Programs', href: '/programs/' },
    { label: 'Coaches', href: '/coaches/' },
    { label: 'Memberships', href: '/memberships/' },
    { label: 'Journal', href: '/journal/' },
    { label: 'About', href: '/about/' },
  ],
  /** Header and closing action buttons. */
  cta: {
    primary: { label: 'Book a $34 trial', href: '/contact/?tier=drop-in' },
    secondary: { label: '7-day timetable', href: '/schedule/' },
    memberships: { label: 'Compare memberships', href: '/memberships/' },
  },
  /** Optional top court-line notice above the masthead. Set `text` to '' to hide. */
  announcement: {
    text: 'Cycle 14 (12-Week Eccentric Barbell & Reformer Spine Block) opens Monday — 6 Unlimited Club spots remaining.',
    href: '/memberships/#calculator',
  },
  /** Footer directory columns. */
  footer: {
    blurb:
      'An architectural barbell strength, eight-carriage reformer mobility and threshold conditioning club in Portland. Every set tempo-prescribed, every roster capped so your coach knows your numbers.',
    columns: [
      {
        title: 'Floor & Timetable',
        links: [
          { label: '7-day class schedule', href: '/schedule/' },
          { label: 'Memberships & packs', href: '/memberships/' },
          { label: 'Break-even calculator', href: '/memberships/#calculator' },
          { label: 'Book a trial session', href: '/contact/' },
        ],
      },
      {
        title: 'Training Tracks',
        links: [
          { label: 'Foundational Barbell', href: '/programs/foundational-barbell/' },
          { label: 'Reformer Spine Mobility', href: '/programs/reformer-spine-mobility/' },
          { label: 'Threshold Erg Club', href: '/programs/threshold-erg-club/' },
          { label: 'All 6 programs', href: '/programs/' },
        ],
      },
      {
        title: 'Club & Editorial',
        links: [
          { label: 'Coaching roster', href: '/coaches/' },
          { label: 'Facility & apparatus', href: '/about/' },
          { label: 'Training journal', href: '/journal/' },
          { label: 'RSS feed', href: '/journal/rss.xml' },
        ],
      },
      {
        title: 'Policies & Waiver',
        links: [
          { label: 'Privacy policy', href: '/privacy/' },
          { label: 'Terms & studio waiver', href: '/terms/' },
          { label: 'Refund & freeze policy', href: '/refund/' },
        ],
      },
    ],
  },

  /**
   * External class booking / trial calendar link from your studio management platform.
   * When empty, trial booking buttons route cleanly to /contact/?session=<id>.
   */
  bookingUrl: '',

  /**
   * Direct checkout links for memberships and class packs.
   * Keys correspond to `id` in src/content/tiers/*.json.
   * Leave any link empty to fall back gracefully to /contact/?tier=<id>.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    links: {
      'drop-in': '',
      'pack-10': '',
      'cadence-8': '',
      unlimited: '',
    } as Record<string, string>,
  },

  /** Trial & contact form POST endpoint (any HTTPS form backend). Empty = mailto fallback. */
  formEndpoint: '',

  /** Domains in Markdown content that should receive rel="sponsored nofollow noopener". */
  affiliateHosts: ['partner.example.org'] as readonly string[],

  /**
   * Optional AdSense monetization for /journal/ training essays.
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
