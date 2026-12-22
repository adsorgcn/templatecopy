/**
 * site.config.ts — every conference setting an organizer normally changes lives here.
 *
 * Change the symposium name, dates, venue, web address, emails and checkout links
 * below, then run `npm run og && npm run build`. Pages, SEO tags, structured data,
 * calendar (.ics) exports, robots.txt, llms.txt and ads.txt all read from this file.
 *
 * While `url` is still https://example.com every page is marked noindex and
 * robots.txt blocks crawlers. Put your real domain in and indexing turns on.
 */

export const site = {
  /** Conference / festival name shown in the header, titles and passes. */
  name: 'Gridweek',
  /** Short line used on the home page title, poster hero and share cards. */
  tagline: 'Three days of systems, type and machines that last',
  /** Default meta description (keep it 120–160 characters). */
  description:
    'Gridweek is an annual three-day symposium on resilient software systems, industrial design and typographic engineering at Messehalle Nord in Basel.',
  /** Your live address, no trailing slash. */
  url: 'https://example.com',
  /** Language of the site (used on <html lang>). */
  lang: 'en',
  /** Locale used for price and date formatting. */
  locale: 'en-US',
  /** Main contact address. Used on contact, legal pages and as form fallback. */
  email: 'hello@example.com',
  /** Department addresses shown on the contact page. Leave empty to hide. */
  emails: {
    tickets: 'tickets@example.com',
    sponsors: 'partners@example.com',
    speakers: 'program@example.com',
  },

  /** Event coordinates, dates and rooms used across timetable, venue and .ics exports. */
  event: {
    edition: '09',
    year: 2027,
    datesLabel: '14–16 OCT 2027',
    startDate: '2027-10-14',
    endDate: '2027-10-16',
    city: 'BASEL, CH',
    venueName: 'Messehalle Nord',
    venueAddress: 'Werkstrasse 48, 4057 Basel, Switzerland',
    timezone: 'Europe/Zurich',
    /** UTC offset during the event dates (CEST = +02:00), used for calendar timestamps. */
    utcOffset: '+02:00',
    capacity: 640,
    refundCutoffDays: 30,
    transferCutoffDays: 3,
    days: [
      { id: 'day-1', index: 1, code: 'THU 14 OCT', iso: '2027-10-14', label: 'Day 01 · Foundations', doors: '08:15' },
      { id: 'day-2', index: 2, code: 'FRI 15 OCT', iso: '2027-10-15', label: 'Day 02 · Fabrication', doors: '08:30' },
      { id: 'day-3', index: 3, code: 'SAT 16 OCT', iso: '2027-10-16', label: 'Day 03 · Systems & Labs', doors: '08:30' },
    ],
    rooms: [
      {
        id: 'stage-a',
        code: 'HALL A',
        name: 'Stage A (Main Hall)',
        floor: 'Ground · North Span',
        seats: 420,
        kind: 'stage',
      },
      {
        id: 'stage-b',
        code: 'HALL B',
        name: 'Stage B (Foundry)',
        floor: 'Ground · East Shed',
        seats: 180,
        kind: 'stage',
      },
      {
        id: 'room-c',
        code: 'ROOM C',
        name: 'Room C (Workshops)',
        floor: 'Mezzanine · Drafting Bay',
        seats: 40,
        kind: 'workshop',
      },
    ],
  },

  /** Organizer legal entity, used in the footer and legal policies. */
  company: {
    legalName: 'Gridweek Forum GmbH',
    address: 'Werkstrasse 48, 4057 Basel, Switzerland',
    founded: 2019,
    registrationNote: 'Commercial Register Basel-Stadt · CHE-000.000.000 (Demo Placeholder)',
  },

  /** Social profiles. External links always open in a new tab. */
  social: [
    { label: 'Mastodon', href: 'https://social.example.org/@gridweek' },
    { label: 'X', href: 'https://microblog.example.org/gridweek' },
    { label: 'LinkedIn', href: 'https://network.example.org/company/gridweek' },
    { label: 'Talk Archive', href: 'https://archive.example.org/gridweek' },
  ],

  /** Top navigation. */
  nav: [
    { label: 'Schedule', href: '/schedule/' },
    { label: 'Speakers', href: '/speakers/' },
    { label: 'Tickets', href: '/tickets/' },
    { label: 'Venue', href: '/venue/' },
    { label: 'Sponsors', href: '/sponsors/' },
    { label: 'Updates', href: '/updates/' },
  ],

  /** Primary actions in header and hero banners. */
  cta: {
    primary: { label: 'Get passes', href: '/tickets/' },
    secondary: { label: 'Build schedule', href: '/schedule/' },
    sponsor: { label: 'Sponsor 2027', href: '/sponsors/#prospectus' },
  },

  /** Top punch-card bulletin strip. Set `text` to '' to hide it. */
  announcement: {
    text: 'BATCH 01 OPEN · EARLY BIRD CONFERENCE PASSES ($340) UNTIL 30 JUNE',
    href: '/tickets/',
  },

  /** Footer link columns. */
  footer: {
    blurb:
      'An independent three-day symposium on durable software architecture, industrial design and typographic precision.',
    columns: [
      {
        title: 'Program',
        links: [
          { label: '3-Day Schedule', href: '/schedule/' },
          { label: 'Speakers', href: '/speakers/' },
          { label: 'Venue & Floorplan', href: '/venue/' },
          { label: 'Dispatches', href: '/updates/' },
        ],
      },
      {
        title: 'Passes & Partners',
        links: [
          { label: 'Ticket Passes', href: '/tickets/' },
          { label: 'Team Group Calculator', href: '/tickets/#group-calculator' },
          { label: 'Sponsors', href: '/sponsors/' },
          { label: '2027 Prospectus', href: '/sponsors/#prospectus' },
        ],
      },
      {
        title: 'Symposium',
        links: [
          { label: 'About Gridweek', href: '/about/' },
          { label: 'Contact & Press', href: '/contact/' },
          { label: 'RSS Feed', href: '/updates/rss.xml' },
          { label: 'Video Archive', href: 'https://archive.example.org/gridweek' },
        ],
      },
      {
        title: 'Policies',
        links: [
          { label: 'Privacy Policy', href: '/privacy/' },
          { label: 'Terms & Code of Conduct', href: '/terms/' },
          { label: 'Refunds & Transfers', href: '/refund/' },
        ],
      },
    ],
  },

  /**
   * Payments. Paste hosted checkout links (Stripe Payment Links, Tito, Luma, Lemon Squeezy, etc.).
   * Keys in `links` match `id` in `src/content/passes/*.json`.
   * Keys in `sponsorLinks` match tier IDs (`keystone`, `stage`, `supporter`).
   * An empty link falls back cleanly to `/contact/?pass=<id>` or `/contact/?topic=sponsor&tier=<id>`.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    links: {
      'early-bird': '',
      conference: '',
      workshop: '',
      'team-pack': '',
    } as Record<string, string>,
    sponsorLinks: {
      keystone: '',
      stage: '',
      supporter: '',
    } as Record<string, string>,
  },

  /** Contact & sponsor inquiry form endpoint. Empty = opens visitor's email client via mailto. */
  formEndpoint: '',

  /**
   * Advertising on event update dispatches. Leave adsenseClient empty and zero ad code is output.
   * Fill it (e.g. 'ca-pub-0000000000000000') to load AdSense, render AdSlot and emit /ads.txt.
   */
  ads: {
    adsenseClient: '',
    slots: {
      update: '',
    } as Record<string, string>,
  },

  /** Domains in Markdown content that should receive rel="sponsored nofollow noopener". */
  affiliateHosts: [] as string[],
} as const;

export type Site = typeof site;

/** True while the site still uses the placeholder domain. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
