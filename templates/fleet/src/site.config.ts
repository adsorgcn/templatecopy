/**
 * site.config.ts — single source of truth for every depot, domain, tariff currency,
 * checkout link, inquiry endpoint and optional AdSense setting across Grandtour.
 *
 * While `url` remains https://example.com, every page emits `noindex, nofollow` and
 * /robots.txt blocks crawlers. Switch `url` to your live domain and indexing opens automatically.
 */

export const site = {
  /** Charter house / rental brand name shown in the masthead, page titles and policies. */
  name: 'Grandtour',
  /** Signature line shown in the home title, footer plinth and Open Graph plate. */
  tagline: 'Touring coupes, electric wagons and coastal cruisers, handed over full',
  /** Default meta description (120 to 160 characters). */
  description:
    'Grandtour hands over bespoke grand-tourer coupes, 800V electric alpine wagons, overland campers and 42ft coastal day-cruisers across Zurich, Geneva, Antibes and Bergen.',
  /** Live site origin without trailing slash. */
  url: 'https://example.com',
  /** Primary language tag used on <html lang>. */
  lang: 'en',
  /** Primary reservations & dispatch desk. Used on /contact/, /reserve/, policies and mailto fallback. */
  email: 'dispatch@example.com',
  /** Direct specialist desks shown on /contact/ and /reserve/. Leave any field empty to hide it. */
  emails: {
    reservations: 'reservations@example.com',
    concierge: 'apron-marina@example.com',
    legal: 'compliance@example.com',
  },
  /** Legal entity and European handover depots used in footer, structured data and charter terms. */
  company: {
    legalName: 'Grandtour Charter & Coachworks Ltd.',
    address:
      'Flughafenstrasse 84, Hangar C, 8302 Kloten-Zurich, Switzerland · Quai du Sud 18, 06600 Antibes, France',
    founded: 2019,
    depots: [
      'Zurich Apron Gate C · Land & EV',
      'Geneva Alpine Depot · Land & Overland',
      'Antibes Quai du Sud · Coastal & GT',
      'Bergen Fjord Slipway 4 · Overland & Marine',
    ],
    fleetCount: 34,
  },
  /** Live seasonal dispatch telemetry shown in the masthead and reservation desk. */
  dispatch: {
    season: 'Alpine & Med Season 2027',
    handoverStandard: '98%+ Fuel / SoC · 12-Min Handover',
    note: '4 European depots · Direct apron & slipway delivery',
  },
  /** External directory profiles. Always opened in a new tab with rel="noopener". */
  social: [
    { label: 'Touring Logbook', href: 'https://journal.example.org/grandtour' },
    { label: 'Maritime Registry', href: 'https://maritime.example.org/grandtour' },
    { label: 'Route Dispatches', href: 'https://social.example.org/grandtour' },
    { label: 'Coachworks Index', href: 'https://coachworks.example.org/grandtour' },
  ],
  /** Primary header navigation (all internal routes end with a trailing slash). */
  nav: [
    { label: 'Fleet', href: '/fleet/' },
    { label: 'Routes', href: '/routes/' },
    { label: 'Club Passes', href: '/club/' },
    { label: 'Journal', href: '/journal/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ],
  /** Masthead and closing plinth action buttons. */
  cta: {
    primary: { label: 'Reserve & Tariff', href: '/reserve/' },
    secondary: { label: 'Club Passes', href: '/club/' },
    calculator: { label: 'Calculate tariff', href: '/#calculator' },
  },
  /** Optional top dispatch ticker above the masthead. Set `text` to '' to hide. */
  announcement: {
    text: '2027 Alpine Pass & Mediterranean Coastal calendar open — 7+ day (-12%) and 14+ day (-22%) touring tariffs active.',
    href: '/reserve/',
  },
  /** Footer directory columns. */
  footer: {
    blurb:
      'Independent European grand-touring garage and coastal day-charter house. Coachbuilt coupes, 800V shooting brakes, four-season overland campers and 42ft walkaround cruisers — prepared in-house and handed over full.',
    columns: [
      {
        title: 'Fleet Ledger',
        links: [
          { label: 'All vehicles & vessels', href: '/fleet/' },
          { label: 'Valkyr GT-4 Coupe', href: '/fleet/valkyr-gt4/' },
          { label: 'Nordkapp E-Wagon', href: '/fleet/nordkapp-ewagon/' },
          { label: 'Alpenglow Camper L2', href: '/fleet/alpenglow-camper-l2/' },
          { label: 'Solstice 42 Daycruiser', href: '/fleet/solstice-42-daycruiser/' },
        ],
      },
      {
        title: 'Charter & Club',
        links: [
          { label: 'Tariff calculator & reserve', href: '/reserve/' },
          { label: 'Curated touring routes', href: '/routes/' },
          { label: 'Seasonal club passes', href: '/club/' },
          { label: 'Pass comparison matrix', href: '/club/#matrix' },
        ],
      },
      {
        title: 'House & Dispatches',
        links: [
          { label: 'Coachworks & depots', href: '/about/' },
          { label: 'Field & route journal', href: '/journal/' },
          { label: 'RSS dispatch feed', href: '/journal/rss.xml' },
          { label: 'Concierge & AOG contact', href: '/contact/' },
        ],
      },
      {
        title: 'Charter Terms',
        links: [
          { label: 'Driver, skipper & terms', href: '/terms/' },
          { label: 'Security hold & refunds', href: '/refund/' },
          { label: 'Privacy & telemetry policy', href: '/privacy/' },
        ],
      },
    ],
  },

  /**
   * Optional direct scheduling link for bespoke multi-week itinerary briefings.
   * When empty, buttons route cleanly to /contact/?topic=itinerary-briefing.
   */
  bookingUrl: '',

  /**
   * Currency and seasonal member pass checkout links on /club/.
   * Keys match `id` in src/content/passes/*.json.
   * Leave any link empty to fall back gracefully to /reserve/?pass=<id>#inquiry.
   */
  payments: {
    currency: 'EUR',
    symbol: '€',
    links: {
      alpine2500: '',
      continent6000: '',
      syndicate: '',
    } as Record<string, string>,
  },

  /** Reservation & contact form POST endpoint (any HTTPS form backend). Empty = mailto fallback. */
  formEndpoint: '',

  /** Domains in Markdown content that should receive rel="sponsored nofollow noopener". */
  affiliateHosts: ['partner.example.org'] as readonly string[],

  /**
   * Optional AdSense monetization for /journal/ dispatches.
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
