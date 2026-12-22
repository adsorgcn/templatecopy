/**
 * site.config.ts — every workshop-level setting a shop owner normally changes lives here.
 *
 * Update the workshop name, live domain, contact desk emails, hours, deposit checkout links
 * and optional AdSense ID below, then run `npm run og && npm run build`.
 *
 * While `url` remains https://example.com every page emits `noindex, nofollow` and
 * robots.txt blocks crawlers. Switch `url` to your live domain and indexing opens up.
 */

export const site = {
  /** Workshop brand name shown in the masthead, stamped job cards, titles and policies. */
  name: 'BaySeven',
  /** Core promise shown in the home title, footer and Open Graph job-card plate. */
  tagline: 'Independent EV and mechanical workshop. Every bolt and hour on the job card',
  /** Default meta description (120–160 characters). */
  description:
    'BaySeven is an independent high-voltage EV, 4-wheel laser alignment and mechanical workshop. Itemized flat-rate job cards, OE-grade parts and zero hidden fees.',
  /** Live site origin without trailing slash. */
  url: 'https://example.com',
  /** Primary language tag used on <html lang>. */
  lang: 'en',
  /** Primary service desk email. Used on /contact/, /job-card/, legal pages and mailto fallback. */
  email: 'service@example.com',
  /** Main service advisor telephone line (display + tel: link). Leave empty to hide. */
  phone: '+1 (555) 014-7700',
  /** Direct workshop desks shown on /contact/. Leave any field empty to hide it. */
  emails: {
    serviceDesk: 'service@example.com',
    fleet: 'fleet@example.com',
    warranty: 'warranty@example.com',
  },
  /** Legal entity, physical bay address and operating schedule. */
  company: {
    legalName: 'BaySeven Mechanical & High-Voltage Workshop Ltd.',
    address: '740 Foundry Way, Bays 01–07, North Harbour Industrial Park, Vancouver, BC V5L 2N8',
    founded: 2019,
    bays: 7,
    hours: [
      'Mon – Fri · 07:30 – 18:00 (Bays 01–07 Full Service)',
      'Sat · 08:00 – 13:00 (Diagnostics & 4-Wheel Alignment)',
      '24/7 · Coded Early-Bird Key-Drop Locker at Bay 01',
    ],
    warrantySummary: '24-month / 40,000 km written parts & torque warranty',
  },
  /** Live bay capacity readout shown in the masthead and job-card estimator. */
  bayStatus: {
    stamp: 'BAY 01–07 // ISO 6789 CALIBRATED',
    note: 'Next open bay: Thu 08:00',
    environmentalFee: 8,
  },
  /** External trade directories & profiles. Always opened in a new tab with rel="noopener". */
  social: [
    { label: 'Workshop Logbook', href: 'https://logbook.example.org/bayseven' },
    { label: 'Trade Registry', href: 'https://registry.example.org/workshops/bayseven' },
    { label: 'Teardown Archive', href: 'https://video.example.org/bayseven' },
    { label: 'EV Safety Guild', href: 'https://guild.example.org/members/bayseven' },
  ],
  /** Primary header navigation (all internal routes carry trailing slashes). */
  nav: [
    { label: 'Job Card', href: '/job-card/' },
    { label: 'Service Bays', href: '/services/' },
    { label: 'Fleet Care', href: '/fleet-care/' },
    { label: 'Tech Bulletins', href: '/guides/' },
    { label: 'About', href: '/about/' },
  ],
  /** Header and closing action buttons. */
  cta: {
    primary: { label: 'Build Job Card', href: '/job-card/' },
    secondary: { label: 'Book Drop-Off', href: '/contact/' },
  },
  /** Optional top workshop notice bar above the masthead. Set `text` to '' to hide. */
  announcement: {
    text: 'HV Bays 01–02 & 4-Camera Optical Alignment Rack open for weekday 08:00 drop-off · $0 hidden shop-supply markup.',
    href: '/job-card/',
  },
  /** Footer directory columns. */
  footer: {
    blurb:
      'Seven-bay independent EV, hybrid and mechanical workshop. Calibrated digital torque logs, retained old parts on request, and flat-rate job cards approved in writing before a wrench turns.',
    columns: [
      {
        title: 'Workshop',
        links: [
          { label: 'Interactive job-card builder', href: '/job-card/' },
          { label: 'All 6 service departments', href: '/services/' },
          { label: 'Fleet care (5–40 vehicles)', href: '/fleet-care/' },
          { label: 'Technicians & metrology', href: '/about/' },
        ],
      },
      {
        title: 'Service Bays',
        links: [
          { label: 'HV EV & Hybrid Diagnostics', href: '/services/hv-ev-diagnostics/' },
          { label: 'Scheduled Logbook Service', href: '/services/scheduled-logbook-service/' },
          { label: '4-Wheel Laser Alignment', href: '/services/chassis-laser-alignment/' },
          { label: 'Brake Hydraulics & Regen', href: '/services/brake-hydraulics/' },
          { label: 'Heat-Pump & A/C Thermal', href: '/services/ac-heatpump-service/' },
          { label: 'Ceramic Surface Protection', href: '/services/ceramic-detailing-protection/' },
        ],
      },
      {
        title: 'Bulletins & Intake',
        links: [
          { label: 'Owner inspection bulletins', href: '/guides/' },
          { label: 'Bulletins RSS feed', href: '/guides/rss.xml' },
          { label: 'Pre-purchase inspections', href: '/job-card/#deposits' },
          { label: 'Drop-off & key locker', href: '/contact/' },
        ],
      },
      {
        title: 'Policies',
        links: [
          { label: 'Privacy & OBD data policy', href: '/privacy/' },
          { label: 'Warranty & authorisation', href: '/terms/' },
          { label: 'Deposit & refund policy', href: '/refund/' },
        ],
      },
    ],
  },

  /**
   * Optional fixed-fee checkout links for pre-purchase inspections and diagnostic bay reservations
   * rendered by BuyButton.astro on /job-card/.
   * Leave any link empty ('') to hide the online payment button cleanly (visitors still book via #drop-off).
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    links: {
      ppi: '',
      diagnostic: '',
      alignment: '',
    } as Record<string, string>,
  },

  /** Form POST endpoint for /job-card/#drop-off and /contact/. Empty = structured mailto fallback. */
  formEndpoint: '',

  /** Domains in Markdown content that automatically receive rel="sponsored nofollow noopener". */
  affiliateHosts: ['parts.example.org'] as readonly string[],

  /**
   * Optional AdSense monetization for /guides/ maintenance bulletins.
   * Leave adsenseClient empty to emit zero ad scripts, zero slots and no /ads.txt.
   */
  ads: {
    adsenseClient: '',
    slots: {
      guides: '',
    } as Record<string, string>,
  },
} as const;

export type Site = typeof site;

/** True while `site.url` is still the example.com placeholder domain. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
