/**
 * site.config.ts — every workshop-level setting a site owner normally changes lives here.
 *
 * Update the workshop name, live domain, emails, coverage regions and checkout links below,
 * then run `npm run build`. Pages, SEO tags, structured data, robots.txt, llms.txt
 * and ads.txt all read from this single file.
 *
 * While `url` remains https://example.com every page emits `noindex, nofollow` and
 * robots.txt blocks crawlers. Switch `url` to your live domain and indexing opens up.
 */

export const site = {
  /** Workshop / contractor brand name shown in the masthead, page titles and legal pages. */
  name: 'Joinery & Stone',
  /** Architectural tagline shown in the home title, footer and Open Graph elevation plate. */
  tagline: 'Kitchens, extensions and courtyards built to architectural drawings',
  /** Default meta description (keep between 120 and 160 characters). */
  description:
    'Joinery & Stone builds bespoke timber kitchens, glazed oak extensions and dry-stone courtyards to architectural drawings with fixed build schedules.',
  /** Live site origin without trailing slash. */
  url: 'https://example.com',
  /** Primary language tag used on <html lang>. */
  lang: 'en',
  /** Primary workshop intake address. Used on /contact/, legal pages and mailto fallback. */
  email: 'workshop@example.com',
  /** Direct workshop desks shown on /contact/. Leave any field empty to hide it. */
  emails: {
    enquiries: 'surveys@example.com',
    architects: 'drawings@example.com',
    legal: 'contracts@example.com',
  },
  /** Workshop telephone line (demo uses Ofcom reserved fictional number range). */
  phone: '+44 1632 960418',
  /** Legal entity, workshop yard and operational facts used in footer, structured data and contracts. */
  company: {
    legalName: 'Joinery & Stone Workshop Ltd.',
    address: 'Unit 4, Millrace Timber Yard, Ashcombe Lane, Stroudwater GL5 9QX, United Kingdom',
    founded: 2017,
    regions: ['Cotswolds & Severn Vale', 'Bath & Bristol', 'West London & Thames Valley'],
    benchJoiners: 11,
    warrantyYears: 10,
  },
  /** Current bench & site contract capacity shown in the masthead and enquiry sheet. */
  availability: {
    season: 'Autumn 2027',
    slotsOpen: 2,
    note: '2 bench & site build slots open',
  },
  /** External profiles. Always opened in a new tab with rel="noopener". */
  social: [
    { label: 'Architectural Index', href: 'https://folio.example.org/joinery-and-stone' },
    { label: 'Craft Guild Directory', href: 'https://craft.example.org/joinery-and-stone' },
    { label: 'Workshop Dispatches', href: 'https://journal.example.org/joinery-and-stone' },
  ],
  /** Primary header navigation. */
  nav: [
    { label: 'Projects', href: '/projects/' },
    { label: 'Craft & Materials', href: '/craft/' },
    { label: 'Process', href: '/process/' },
    { label: 'Estimator', href: '/estimator/' },
    { label: 'Journal', href: '/journal/' },
    { label: 'About', href: '/about/' },
  ],
  /** Header and closing action buttons. */
  cta: {
    primary: { label: 'Estimate a build', href: '/estimator/' },
    secondary: { label: 'Book site survey', href: '/contact/' },
    survey: { label: 'Commission measured survey', href: '/estimator/#survey-package' },
  },
  /** Optional top workshop schedule notice above the masthead. Set `text` to '' to hide. */
  announcement: {
    text: 'Autumn 2027 bench joinery & site build schedule open — booking laser measured surveys now.',
    href: '/estimator/#survey-package',
  },
  /** Footer directory columns. */
  footer: {
    blurb:
      'An eleven-person architectural joinery workshop, residential renovation contractor and dry-stone courtyard builder. Kiln-equilibrated hardwood, breathable lime mortar and fixed five-stage build contracts.',
    columns: [
      {
        title: 'Commissions',
        links: [
          { label: 'Completed projects', href: '/projects/' },
          { label: 'Kitchens & larders', href: '/projects/stroudwater-larder-kitchen/' },
          { label: 'Glazed oak extensions', href: '/projects/cotswold-glazed-oak-extension/' },
          { label: 'Dry-stone courtyards', href: '/projects/windrush-walled-courtyard/' },
        ],
      },
      {
        title: 'Workshop & Craft',
        links: [
          { label: 'Timber & stone swatches', href: '/craft/' },
          { label: '5-stage build contract', href: '/process/' },
          { label: 'Renovation estimator', href: '/estimator/' },
          { label: 'Measured survey pack', href: '/estimator/#survey-package' },
        ],
      },
      {
        title: 'Practice',
        links: [
          { label: 'About the workshop', href: '/about/' },
          { label: 'Workshop notebooks', href: '/journal/' },
          { label: 'RSS feed', href: '/journal/rss.xml' },
          { label: 'Enquiry & tender sheet', href: '/contact/' },
        ],
      },
      {
        title: 'Policies',
        links: [
          { label: 'Privacy policy', href: '/privacy/' },
          { label: 'Contract terms', href: '/terms/' },
          { label: 'Survey & deposit refunds', href: '/refund/' },
        ],
      },
    ],
  },

  /**
   * Optional calendar booking link for initial architectural consultations.
   * When empty, consultation buttons route cleanly to /contact/?package=consultation.
   */
  bookingUrl: '',

  /**
   * Paid pre-contract packages (On-Site Measured Survey, Tender Drawing Review, Swatch Chest).
   * Keys correspond to `id` in src/content/packages/*.json and `linkKey` on BuyButton.astro.
   * Leave any link empty to hide direct checkout or route cleanly to /contact/?package=<id>.
   */
  payments: {
    currency: 'GBP',
    symbol: '£',
    links: {
      survey: '',
      drawingReview: '',
      sampleBox: '',
    } as Record<string, string>,
  },

  /** Contact form POST endpoint (any HTTPS form backend). Empty = mailto fallback. */
  formEndpoint: '',

  /** Domains in Markdown content that should receive rel="sponsored nofollow noopener". */
  affiliateHosts: ['partner.example.org'] as readonly string[],

  /**
   * Optional AdSense monetization for /journal/ workshop notebooks.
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
