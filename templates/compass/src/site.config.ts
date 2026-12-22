/**
 * site.config.ts — every expedition-outfitter setting a site owner normally edits lives here.
 *
 * Update the brand name, live domain, basecamp desks, checkout links and optional AdSense ID
 * below, then run `npm run og && npm run build`. Every page, SEO tag, JSON-LD graph,
 * robots.txt, llms.txt and ads.txt reads from this single file.
 *
 * While `url` remains https://example.com every page emits `noindex, nofollow` and
 * robots.txt blocks crawlers. Switch `url` to your live domain and indexing opens automatically.
 */

export const site = {
  /** Outfitter / tour operator name shown in the masthead, page titles and policies. */
  name: 'Ridgeline',
  /** Field-atlas tagline shown in the home title, footer and Open Graph survey plate. */
  tagline: 'Small-group ridge traverses and coastal crossings, eight walkers max',
  /** Default meta description (keep between 120 and 160 characters). */
  description:
    'Ridgeline leads eight-walker alpine hut traverses, fjord sea-to-crest crossings and high-pass gravel tours with certified mountain leaders and zero mass tourism.',
  /** Live site origin without trailing slash. */
  url: 'https://example.com',
  /** Primary language tag used on <html lang>. */
  lang: 'en',
  /** Theme color matching --color-map topographic parchment. */
  themeColor: '#f5f2ea',
  /** Primary basecamp dispatch email. Used on /contact/, /book/, legal pages and mailto fallback. */
  email: 'dispatch@example.com',
  /** Direct basecamp desks shown on /contact/. Leave any field empty to hide it. */
  emails: {
    expeditions: 'berths@example.com',
    charters: 'charters@example.com',
    press: 'press@example.com',
    legal: 'legal@example.com',
  },
  /** Legal entity and field basecamps used in the footer, structured data and terms. */
  company: {
    legalName: 'Ridgeline Field Expeditions Ltd.',
    address:
      'Survey House, 14 Cairn Wynd, Valserine Station, VS-1940 · Boathouse Pier 3, Skjold Harbour, NO-6894',
    founded: 2018,
    basecamps: ['Valserine Base · 46°14′N 07°38′E', 'Skjold Harbour · 61°28′N 06°44′E'],
    groupCap: 8,
  },
  /** Live seasonal berth status shown in the survey header and booking intake. */
  seasonLedger: {
    window: '2027 Field Season',
    openDepartures: 10,
    note: '12 scheduled crossings · max 8 walkers',
    datumCoords: "46°14'N · 07°38'E",
  },
  /** External field profiles. Always opened in a new tab with rel="noopener". */
  social: [
    { label: 'Route Archive', href: 'https://atlas.example.org/ridgeline' },
    { label: 'Field Dispatches', href: 'https://journal.example.org/ridgeline' },
    { label: 'Alpine Stewardship', href: 'https://stewards.example.org/ridgeline' },
    { label: 'Weather Telemetry', href: 'https://meteo.example.org/ridgeline' },
  ],
  /** Primary header navigation (all internal routes carry trailing slashes). */
  nav: [
    { label: 'Expeditions', href: '/expeditions/' },
    { label: '2027 Calendar', href: '/calendar/' },
    { label: 'Guides', href: '/guides/' },
    { label: 'Field Notes', href: '/field-notes/' },
    { label: 'About', href: '/about/' },
  ],
  /** Header and closing survey action buttons. */
  cta: {
    primary: { label: 'Hold a Berth', href: '/book/' },
    secondary: { label: '2027 Departures', href: '/calendar/' },
    charter: { label: 'Private Charter', href: '/book/#questionnaire' },
  },
  /** Optional top field bulletin above the masthead. Set `text` to '' to hide. */
  announcement: {
    text: '2027 Alpine & Fjord Schedule Open — June Snowline, August Dry Ridge & October Larch berths now booking.',
    href: '/calendar/',
  },
  /** Footer directory columns. */
  footer: {
    blurb:
      'Small-group mountain hut traverses, fjord sea-to-crest crossings and high-pass gravel tours. Capped strictly at eight walkers per leader, mapped by contour and walked without haste.',
    columns: [
      {
        title: 'Routes',
        links: [
          { label: 'All 6 Expeditions', href: '/expeditions/' },
          { label: 'Valserine High Traverse', href: '/expeditions/valserine-high-traverse/' },
          { label: 'Skjold Fjord Sea-to-Crest', href: '/expeditions/skjold-fjord-sea-to-crest/' },
          { label: 'Basalt Mesa Winter Crossing', href: '/expeditions/basalt-mesa-winter-crossing/' },
        ],
      },
      {
        title: 'Departures',
        links: [
          { label: '2027 Departure Calendar', href: '/calendar/' },
          { label: 'Reserve a Berth & Tariffs', href: '/book/' },
          { label: 'Private 8-Walker Charters', href: '/book/#questionnaire' },
          { label: 'Elevation & Kit Calibrator', href: '/#scrubber' },
        ],
      },
      {
        title: 'Field Craft',
        links: [
          { label: 'Expedition Leaders', href: '/guides/' },
          { label: 'Field Notes & Essays', href: '/field-notes/' },
          { label: 'Field Notes RSS', href: '/field-notes/rss.xml' },
          { label: 'About Ridgeline', href: '/about/' },
          { label: 'Basecamp Contact', href: '/contact/' },
        ],
      },
      {
        title: 'Policies',
        links: [
          { label: 'Privacy Policy', href: '/privacy/' },
          { label: 'Terms & Weather Rerouting', href: '/terms/' },
          { label: 'Deposit & Refund Schedule', href: '/refund/' },
        ],
      },
    ],
  },

  /**
   * Optional 1-on-1 route readiness video call scheduling link.
   * When empty, readiness review buttons route cleanly to /book/?tier=routeConsult#questionnaire.
   */
  bookingUrl: '',

  /**
   * Berth deposit, private group charter retainer and route readiness review checkout links.
   * Keys correspond to `id` in src/content/tariffs.json and BuyButton.astro `plan` prop.
   * Leave any link empty to fall back gracefully to the /book/#questionnaire intake form.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    links: {
      berthDeposit: '',
      bespokeCharter: '',
      routeConsult: '',
    } as Record<string, string>,
  },

  /** Walker questionnaire & contact form POST endpoint. Empty = structured mailto fallback. */
  formEndpoint: '',

  /** Domains in Markdown content that automatically receive rel="sponsored nofollow noopener". */
  affiliateHosts: ['gear-coop.example.org'] as readonly string[],

  /**
   * Optional AdSense monetization for /field-notes/ dispatch essays.
   * Leave adsenseClient empty to emit zero ad scripts, zero slots and no /ads.txt.
   */
  ads: {
    adsenseClient: '',
    slots: {
      fieldNotes: '',
    } as Record<string, string>,
  },
} as const;

export type Site = typeof site;

/** True while `site.url` is still the example.com placeholder domain. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
