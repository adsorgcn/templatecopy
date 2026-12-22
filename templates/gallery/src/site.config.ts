/**
 * site.config.ts — every kunsthalle, gallery and print-room setting a site owner edits lives here.
 *
 * Update the gallery name, live domain, curatorial desk emails, booking URL and payment links below,
 * then run `npm run og && npm run build`. All pages, museum wall labels, SEO metadata, structured data,
 * robots.txt, llms.txt and ads.txt read directly from this file.
 *
 * While `url` remains https://example.com every page emits `noindex, nofollow` and
 * robots.txt blocks crawlers. Switch `url` to your live domain and search indexing opens automatically.
 */

export const site = {
  /** Gallery / kunsthalle name shown in the masthead, page titles, plaques and legal pages. */
  name: 'Northlight',
  /** Curatorial motto shown in the homepage title, colophon and Open Graph exhibition poster. */
  tagline: 'Works on paper, light and stone from the last twenty years',
  /** Default meta description (keep between 120 and 160 characters). */
  description:
    'Northlight is a contemporary kunsthalle and print edition room in Basel presenting exhibitions, photography monographs and numbered works on paper.',
  /** Live site origin without trailing slash. */
  url: 'https://example.com',
  /** Primary language tag used on <html lang>. */
  lang: 'en',
  /** Primary gallery desk address. Used on /contact/, legal pages and mailto fallback. */
  email: 'desk@example.com',
  /** Direct curatorial & registrar desks shown on /contact/. Leave any field empty to hide it. */
  emails: {
    acquisitions: 'editions@example.com',
    curatorial: 'curatorial@example.com',
    press: 'press@example.com',
    legal: 'registrar@example.com',
  },
  /** Legal trust / gallery entity and architectural premises used in structured data and policies. */
  company: {
    legalName: 'Northlight Kunsthalle & Editions Trust',
    address: 'Werkstrasse 48, 4053 Basel, Switzerland',
    founded: 2016,
    hours: 'Thu–Sun · 11:00–18:30 (Print Room Thu until 20:30)',
    skylight: '5500K North Sawtooth Daylight · Rooms I–IV',
  },
  /** Current season banner & masthead programme readout. */
  season: {
    code: 'WINTER–SPRING 2026/27',
    rooms: 'Rooms I–IV & Print Cabinet',
    note: 'Timed entry open · Free under 18 & Members',
  },
  /** External archival & institutional profiles. Always opened in a new tab with rel="noopener". */
  social: [
    { label: 'Exhibition Dispatches', href: 'https://social.example.org/northlight' },
    { label: 'Print Room Ledger', href: 'https://editions.example.org/northlight' },
    { label: 'Conservation Archive', href: 'https://archive.example.org/northlight' },
    { label: 'Kunsthalle Directory', href: 'https://artindex.example.org/northlight' },
  ],
  /** Primary header navigation (all internal routes use trailing slashes). */
  nav: [
    { label: 'Exhibitions', href: '/exhibitions/' },
    { label: 'Collection', href: '/collection/' },
    { label: 'Essays', href: '/essays/' },
    { label: 'Visit', href: '/visit/' },
    { label: 'Membership', href: '/membership/' },
    { label: 'About', href: '/about/' },
  ],
  /** Header and exhibition closing action buttons. */
  cta: {
    primary: { label: 'Timed entry', href: '/visit/#tickets' },
    secondary: { label: 'Viewing room', href: '/collection/#viewing-room' },
    patron: { label: 'Patron Circle', href: '/membership/' },
  },
  /** Optional exhibition poster notice strip above the masthead. Set `text` to '' to hide. */
  announcement: {
    text: 'Now on view in Rooms I–III: Thresholds of the North Skylight & Mineral Pressures — Timed gallery entry open.',
    href: '/exhibitions/',
  },
  /** Footer colophon and four-column directory. */
  footer: {
    blurb:
      'An independent kunsthalle, paper conservation studio and limited-edition print room housed in a 1928 north-lit weaving shed in Basel.',
    columns: [
      {
        title: 'Programme',
        links: [
          { label: 'Current & upcoming shows', href: '/exhibitions/' },
          { label: 'Thresholds of the North Skylight', href: '/exhibitions/thresholds-of-the-north-skylight/' },
          { label: 'Mineral Pressures', href: '/exhibitions/mineral-pressures-stone-and-rag/' },
          { label: 'Curatorial essays', href: '/essays/' },
        ],
      },
      {
        title: 'Print Room',
        links: [
          { label: 'Numbered editions', href: '/collection/' },
          { label: 'Lighting & scale viewing room', href: '/collection/#viewing-room' },
          { label: 'Framing & conservation specs', href: '/collection/#framing-specs' },
          { label: 'Private viewing appointment', href: '/contact/?inquiry=viewing' },
        ],
      },
      {
        title: 'Kunsthalle',
        links: [
          { label: 'Hours, tickets & floor map', href: '/visit/' },
          { label: 'Patron & Collector Circle', href: '/membership/' },
          { label: 'Architecture & curators', href: '/about/' },
          { label: 'RSS feed', href: '/essays/rss.xml' },
        ],
      },
      {
        title: 'Policies',
        links: [
          { label: 'Collector & press desk', href: '/contact/' },
          { label: 'Privacy policy', href: '/privacy/' },
          { label: 'Terms of acquisition & visit', href: '/terms/' },
          { label: 'Returns, framing & shipping', href: '/refund/' },
        ],
      },
    ],
  },

  /**
   * Optional private Print Cabinet / curatorial tour scheduling URL.
   * When empty, appointment buttons fall back cleanly to /contact/?inquiry=viewing.
   */
  bookingUrl: '',

  /**
   * Payment & checkout links for numbered print editions, timed-entry tickets and Patron Circle tiers.
   * Leave any link empty to route gracefully to /contact/ with pre-filled work, framing or tier details.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    framingUpcharge: {
      unframed: 0,
      oak: 220,
      aluminium: 290,
    },
    links: {
      // Timed entry & curatorial tours (/visit/)
      ticketGeneral: '',
      ticketConcession: '',
      tourPrivate: '',
      // Patron & Collector Circle tiers (/membership/)
      friend: '',
      printPatron: '',
      benefactor: '',
      // Numbered print editions (/collection/)
      meridianStudyIv: '',
      basaltFoldNo7: '',
      polychromeRegisterXii: '',
      blindDatumSuture: '',
      lumenEclipseChamber: '',
      harmonicStaveIii: '',
    } as Record<string, string>,
  },

  /** Contact & collector inquiry POST endpoint (any HTTPS form backend). Empty = mailto fallback. */
  formEndpoint: '',

  /** Domains in Markdown essays that should receive rel="sponsored nofollow noopener". */
  affiliateHosts: ['catalog.example.org'] as readonly string[],

  /**
   * Optional AdSense monetization for /essays/ long-form curatorial & conservation articles.
   * Leave adsenseClient empty to emit zero ad scripts, zero slots and no /ads.txt.
   */
  ads: {
    adsenseClient: '',
    slots: {
      essays: '',
    } as Record<string, string>,
  },
} as const;

export type Site = typeof site;

/** True while `site.url` is still the example.com placeholder domain. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
