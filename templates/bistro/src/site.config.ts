/**
 * site.config.ts — every restaurant, bakery & wine bar setting lives here.
 *
 * Change the venue name, web address, service hours, reservation link and
 * payment links below, then run `npm run build`. Every page, menu sheet,
 * policy token, robots.txt, llms.txt and ads.txt reads from this single file.
 *
 * While `url` is still https://example.com every page is marked noindex and
 * robots.txt blocks crawlers. Replace it with your live domain to go public.
 */

export const site = {
  /** Venue name shown on the nameplate, page titles and printed guest check. */
  name: 'Ember & Salt',
  /** Short line printed under the nameplate and on share cards. */
  tagline: "Wood-fired plates, poured by the glass from five o'clock",
  /** Default meta description (120–160 characters). */
  description:
    'Ember & Salt is a 36-seat neighborhood wood-oven kitchen, morning sourdough larder and natural wine bar serving seasonal hearth plates and house ferments.',
  /** Live address without a trailing slash. */
  url: 'https://example.com',
  /** Primary document language (<html lang>). */
  lang: 'en',
  /** Locale for dates and prices. */
  locale: 'en-US',

  /** Main desk email — used on contact, policies and reservation mailto fallback. */
  email: 'hello@example.com',
  /** Direct desk addresses. Leave any value empty to hide it. */
  emails: {
    events: 'events@example.com',
    bakery: 'bakery@example.com',
    press: 'press@example.com',
  },
  /** Dining room telephone & allergy desk. Leave empty to hide. */
  phone: '+1 (555) 014-3680',

  /** Legal entity & physical street address. */
  company: {
    legalName: 'Ember & Salt Kitchen LLC',
    address: '218 Kilnstone Alley, Harbour Ward, Greyhaven',
    neighborhood: 'Harbour Ward · Steps from Old Kiln Tram Stop',
    founded: 2021,
    seats: 36,
    privateRoomSeats: 14,
    counterSeats: 6,
  },

  /**
   * Weekly service schedule.
   * `openDays` uses JS getDay() numbers (0 = Sun, 3 = Wed ... 6 = Sat) so the
   * homepage badge can show tonight's service window accurately.
   */
  hours: {
    summary: 'Wed–Sun from 17:00 · Sunday Lunch 12:00–15:00 · Bakery Thu–Sun 08:00–13:00',
    openDays: [0, 3, 4, 5, 6] as readonly number[],
    ledger: [
      {
        service: 'Evening Hearth & Wine Bar',
        days: 'Wednesday – Thursday',
        time: '17:00 – 22:00',
        note: 'Last kitchen order 21:15 · 8 bar stools held for walk-ins',
      },
      {
        service: 'Late Weekend Hearth',
        days: 'Friday – Saturday',
        time: '17:00 – 23:00',
        note: 'Last kitchen order 22:00 · Full cellar & by-the-glass list',
      },
      {
        service: 'Sunday Wood-Oven Lunch & Supper',
        days: 'Sunday',
        time: '12:00 – 15:00 & 17:00 – 21:00',
        note: 'Roasts at midday · Family-style supper ticket at 18:30',
      },
      {
        service: 'Morning Bakery Larder Window',
        days: 'Thursday – Sunday',
        time: '08:00 – 13:00 (or sold out)',
        note: 'Country levain, cultured butter & jars from the alley window',
      },
      {
        service: 'Dark Days (Rest & Dough Prep)',
        days: 'Monday – Tuesday',
        time: 'Closed',
        note: 'Stone mill & hearth maintenance',
      },
    ],
  },

  /** House dining room policies, also exposed as {{policy.*}} tokens in Markdown. */
  policy: {
    corkage: '$28 per 750ml bottle (limit two bottles, not on our cellar list)',
    cancelHours: 24,
    privateCancelDays: 7,
    allergyNote:
      'Every dish is cooked in an open kitchen that mills wheat, churns dairy and roasts tree nuts. Tell us your allergies when booking and our chef will mark a dedicated ticket.',
  },

  /**
   * External table booking platform URL (for example 'https://book.example.org/ember-and-salt').
   * Leave empty ('') to use the built-in reservation request form on /reserve/
   * pre-filled with the guest's party size, dietary stamps and chosen dishes.
   */
  reservationUrl: '',

  /**
   * Payment & checkout links for tickets, gift cards and larder pre-orders.
   * Leave any link empty ('') and no external checkout button is rendered;
   * cards cleanly route to a counter pre-order or inquiry request instead.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    links: {
      sundaySupper: '',
      chefsCounter: '',
      giftCard: '',
      levainLoaf: '',
      speltBatard: '',
      culturedButter: '',
      chiliCrisp: '',
      damsonJam: '',
      hearthHamper: '',
    } as Record<string, string>,
  },

  /** Form backend URL for reservation, private-event and contact forms. Empty = opens pre-filled email. */
  formEndpoint: '',

  /**
   * Display advertising on the Kitchen & Cellar Journal.
   * Leave `adsenseClient` empty ('') and zero ad scripts or slots are output.
   * Fill it (e.g. 'ca-pub-0000000000000000') to render AdSlot and /ads.txt.
   */
  ads: {
    adsenseClient: '',
    slots: {
      journal: '',
    } as Record<string, string>,
  },

  /** Hosts in Markdown links that automatically receive rel="sponsored nofollow". */
  affiliateHosts: ['wares.example.org'] as readonly string[],

  /** Social dispatches & notes. External links always open in a new tab. */
  social: [
    { label: 'Kitchen diary', href: 'https://social.example.org/ember-and-salt' },
    { label: 'Cellar log', href: 'https://cellar.example.org/ember-and-salt' },
    { label: 'Hearth dispatches', href: 'https://notes.example.org/ember-and-salt' },
  ],

  /** Top navigation bar. */
  nav: [
    { label: 'Menu', href: '/menu/' },
    { label: 'Reserve', href: '/reserve/' },
    { label: 'Private Dining', href: '/private-dining/' },
    { label: 'Pantry', href: '/pantry/' },
    { label: 'Journal', href: '/journal/' },
    { label: 'About', href: '/about/' },
  ],

  /** Header right-hand buttons. */
  cta: {
    primary: { label: 'Reserve a table', href: '/reserve/' },
    secondary: { label: "Tonight's sheet", href: '/menu/' },
  },

  /** Thin seasonal ribbon above the header. Set `text` to '' to hide it. */
  announcement: {
    text: 'Autumn Hearth Sheet № 14 now pouring · Morning levain window Thu–Sun from 08:00',
    href: '/menu/',
  },

  /** Footer columns. */
  footer: {
    blurb:
      'A 36-seat wood-fired neighborhood dining room, morning sourdough window and low-intervention cellar.',
    columns: [
      {
        title: 'At the Table',
        links: [
          { label: 'Evening & Sunday Menu', href: '/menu/' },
          { label: 'Reserve a Table', href: '/reserve/' },
          { label: 'Cellar Room & Buyouts', href: '/private-dining/' },
          { label: 'Sunday Supper & Gift Cards', href: '/reserve/#tickets' },
        ],
      },
      {
        title: 'Larder & Craft',
        links: [
          { label: 'Bakery & Pantry Goods', href: '/pantry/' },
          { label: 'Kitchen & Cellar Journal', href: '/journal/' },
          { label: 'Journal RSS Feed', href: '/journal/rss.xml' },
        ],
      },
      {
        title: 'The House',
        links: [
          { label: 'Our Team & Growers', href: '/about/' },
          { label: 'Hours, Map & Allergies', href: '/contact/' },
        ],
      },
      {
        title: 'Policies',
        links: [
          { label: 'Privacy Policy', href: '/privacy/' },
          { label: 'Terms of Service', href: '/terms/' },
          { label: 'Tickets, Deposits & Refunds', href: '/refund/' },
        ],
      },
    ],
  },

  /** Default Open Graph image (1200×630) built by `npm run og`. */
  ogImage: '/og.png',
  themeColor: '#FAF5EB',
} as const;

export type Site = typeof site;

/** True while the site still uses the placeholder domain example.com. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
