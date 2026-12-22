/**
 * site.config.ts — every house setting a proprietor edits lives in this one file.
 *
 * Change your guesthouse name, domain, coordinates, seasonal dates, contact email,
 * direct booking URL and gift-voucher payment links below, then run `npm run build`.
 *
 * While `url` is still `https://example.com`, every page outputs `noindex, nofollow`
 * and `/robots.txt` blocks crawlers. Replace it with your live domain to open indexing.
 */

export type SeasonId = 'spring' | 'summer' | 'autumn' | 'winter';

export interface SeasonMeta {
  id: SeasonId;
  name: string;
  months: string;
  daylight: string;
  seaTemp: string;
  highTide: string;
  azimuthDeg: number;
  note: string;
}

export const site = {
  /** Guesthouse / hotel name shown in header, titles, OG card and policies. */
  name: 'Tidehouse',
  /** Short poetic line used on the home title and share card. */
  tagline: 'Seven rooms on the headland, open all four seasons',
  /** Default meta description (keep between 120 and 165 characters). */
  description:
    'Tidehouse is a seven-room coastal guesthouse, wood-fired jetty sauna and evening supper table at 57°28′N. Reserve rooms, seasonal stays and gift vouchers direct.',
  /** Live canonical URL, without trailing slash. */
  url: 'https://example.com',
  /** Primary BCP-47 language code and locale for number/date formatting. */
  lang: 'en',
  locale: 'en-US',

  /** Front-desk contact details. Leave phone or address empty to hide them. */
  email: 'hello@example.com',
  phone: '+1 (207) 555-0148',
  company: {
    legalName: 'Tidehouse Hospitality Ltd.',
    address: '14 North Ness Track, Skerry Sound, ME 04609',
    founded: 2021,
  },

  /** Headland coordinates and datum shown in the architectural rail readouts. */
  coordinates: {
    display: '57°28′14″N · 02°11′08″W',
    lat: 57.4706,
    lng: -2.1856,
    elevation: '18 m above mean high water',
    harborCode: 'NNS-07',
  },

  /** House rhythms, check-in window and direct-booking advantage rules. */
  stay: {
    totalKeys: 7,
    checkIn: '15:00 – 20:00',
    checkOut: '11:00',
    breakfast: '07:30 – 10:00 (larder table included with every direct room)',
    sauna: '07:00 – 09:30 & 16:30 – 21:00 (wood-fired cedar jetty sauna)',
    supper: 'Thursday – Monday at 19:30 (single coastal sitting, 16 seats)',
    dogs: 'Jetty Cabin & Garden Annex welcome one quiet dog ($25 per stay)',
    /** Typical commission markup charged on third-party booking portals (%). */
    portalMarkupPct: 18,
    /** Included direct-booking perk announced in the rate calculator & desk. */
    directPerk: 'private wood-fired sauna slot & morning larder breakfast included',
    /** Days before arrival for a full refund on direct reservations. */
    freeCancelDays: 14,
    /** Days a storm / ferry-cancellation credit remains valid. */
    weatherPolicyDays: 365,
  },

  /** Four-season calendar used by the interactive daylight dial & tariff tables. */
  seasons: [
    {
      id: 'spring',
      name: 'Spring Mist',
      months: 'Apr – May',
      daylight: '15h 10m',
      seaTemp: '8 °C',
      highTide: '06:42',
      azimuthDeg: 112,
      note: 'Eider ducks in the sound, sea thrift along the granite ledges and empty cliff paths.',
    },
    {
      id: 'summer',
      name: 'High Summer',
      months: 'Jun – Aug',
      daylight: '18h 40m',
      seaTemp: '14 °C',
      highTide: '08:15',
      azimuthDeg: 148,
      note: 'Northern twilight lingers past 22:30; bay windows stay latched open to salt air.',
    },
    {
      id: 'autumn',
      name: 'Autumn Gale',
      months: 'Sep – Nov',
      daylight: '11h 55m',
      seaTemp: '11 °C',
      highTide: '17:28',
      azimuthDeg: 94,
      note: 'Atlantic squalls against storm shutters, peat stoves lit at dusk and chanterelle broths.',
    },
    {
      id: 'winter',
      name: 'Winter Sauna',
      months: 'Dec – Mar',
      daylight: '07h 20m',
      seaTemp: '5 °C',
      highTide: '19:04',
      azimuthDeg: 62,
      note: 'Low southern sun, cedar sauna steam over dark water and slow suppers by lantern light.',
    },
  ] as readonly SeasonMeta[],

  defaultSeason: 'autumn' as SeasonId,
  defaultNights: 3,

  /** Top bar announcement. Set `text` to '' to hide it. */
  announcement: {
    text: 'Autumn Gale & Winter Sauna dates open · Direct bookings save 18% vs third-party booking portals + private sauna hour',
    href: '/offers/',
  },

  /** Primary header navigation. */
  nav: [
    { label: 'Rooms', href: '/rooms/' },
    { label: 'Supper & Sauna', href: '/dining/' },
    { label: 'Offers & Vouchers', href: '/offers/' },
    { label: 'Journal', href: '/journal/' },
    { label: 'About', href: '/about/' },
    { label: 'Directions', href: '/contact/' },
  ],

  /** Header action button. */
  cta: {
    label: 'Reserve direct',
    href: '/book/',
  },

  /** External profiles (all open in a new tab with rel="noopener"). */
  social: [
    { label: 'Field diary', href: 'https://social.example.org/tidehouse' },
    { label: 'Skerry tide gauge', href: 'https://tides.example.org/north-ness' },
    { label: 'Coastal footpath chart', href: 'https://charts.example.org/skerry-sound' },
  ],

  /** Footer link columns. */
  footer: {
    blurb:
      'An independent seven-room coastal house, timber jetty sauna and sixteen-seat supper table overlooking Skerry Sound.',
    columns: [
      {
        title: 'Rooms & Stays',
        links: [
          { label: 'All rooms & cabins', href: '/rooms/' },
          { label: 'Jetty Cabin', href: '/rooms/jetty-cabin/' },
          { label: 'Keepers Loft', href: '/rooms/keepers-loft/' },
          { label: 'Cliffside Suite', href: '/rooms/cliffside-suite/' },
          { label: 'Reserve direct', href: '/book/' },
        ],
      },
      {
        title: 'House & Table',
        links: [
          { label: 'Supper & jetty sauna', href: '/dining/' },
          { label: 'Seasonal offers', href: '/offers/' },
          { label: 'Gift vouchers', href: '/offers/#vouchers' },
          { label: 'About Tidehouse', href: '/about/' },
        ],
      },
      {
        title: 'Headland',
        links: [
          { label: 'Tide & field journal', href: '/journal/' },
          { label: 'Ferry & train directions', href: '/contact/' },
          { label: 'Journal RSS feed', href: '/journal/rss.xml' },
        ],
      },
      {
        title: 'Policies',
        links: [
          { label: 'Cancellation & weather', href: '/refund/' },
          { label: 'Privacy policy', href: '/privacy/' },
          { label: 'Terms of stay', href: '/terms/' },
        ],
      },
    ],
  },

  /**
   * Direct booking engine checkout URL (optional).
   * Leave empty ('') to handle commission-free reservation requests directly on `/book/`
   * via `formEndpoint` or a pre-addressed email to `site.email`.
   * If set (for example 'https://reserve.example.org/tidehouse'), `/book/` also displays
   * an instant external checkout button carrying `?room=&season=&nights=`.
   */
  bookingUrl: '',

  /**
   * Currency and hosted payment links for gift vouchers (`src/content/vouchers/*.json`).
   * Leave a link empty ('') and that voucher routes cleanly to `/book/?voucher=<id>`
   * instead of printing an unconfigured payment button.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    links: {
      'sauna-and-supper': '',
      'one-night-harbor': '',
      'weekend-headland': '',
      'open-monetary': '',
    } as Record<string, string>,
  },

  /**
   * Form submission endpoint for `/book/` and `/contact/` enquiries.
   * Empty ('') = forms open a pre-filled email draft to `site.email`.
   */
  formEndpoint: '',

  /** Hosts inside Markdown articles that should receive `rel="sponsored nofollow"`. */
  affiliateHosts: ['gear.example.org'],

  /**
   * Optional display advertising on `/journal/` articles.
   * Leave `adsenseClient` empty ('') and zero ad scripts or ad slots are emitted.
   * Filling it (e.g. 'ca-pub-0000000000000000') also generates `/ads.txt`.
   */
  ads: {
    adsenseClient: '',
    slots: {
      journal: '',
    } as Record<string, string>,
  },

  ogImage: '/og.png',
  themeColor: '#FAF9F5',
} as const;

export type Site = typeof site;

/** True while `site.url` is still set to example.com. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
