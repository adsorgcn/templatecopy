/**
 * site.config.ts — every setting a brokerage or space-leasing site owner changes lives here.
 *
 * Update the brand name, domain, contact emails, mortgage calculator defaults,
 * developer featured-listing payment links, affiliate partners and optional AdSense ID,
 * then run `npm run build`. Pages, SEO tags, robots.txt, llms.txt and ads.txt
 * all read from this single file.
 *
 * While `url` remains https://example.com every page outputs noindex and
 * robots.txt blocks crawlers. Replace it with your live domain to enable indexing.
 */

export const site = {
  /** Brokerage / studio brand name shown in the header, titles and legal pages. */
  name: 'Cornerstone',
  /** Tagline used on the home title, survey sheet masthead and OG card. */
  tagline: 'Homes with daylight, measured floorplans and price per square metre',
  /** Default meta description (keep between 120 and 160 characters). */
  description:
    'Cornerstone sells and lets architectural apartments, townhouses and studio workshops with measured floorplans, sun-path orientation and price per square metre.',
  /** Live canonical origin, without trailing slash. */
  url: 'https://example.com',
  /** HTML document language and formatting locale. */
  lang: 'en',
  locale: 'en-US',

  /** Primary contact address used across contact, legal pages and mailto fallbacks. */
  email: 'hello@example.com',
  /** Desk-specific addresses shown on /contact/. Leave any value empty to hide it. */
  emails: {
    valuations: 'valuations@example.com',
    lettings: 'lettings@example.com',
    developers: 'developers@example.com',
  },

  /** Registered entity details used in the footer, structured data and policy tokens. */
  company: {
    legalName: 'Cornerstone Estates Ltd.',
    address: '14 Surveying Court, Canal Quarter, Northhaven NH2 4BW',
    officeHours: 'Monday – Saturday, 09:00 – 18:00',
    licenseNote: 'Brokerage Registry No. CS-20489 (Fictional Demo Placeholder)',
    founded: 2018,
  },

  /** External profiles. Always opened in a new tab with rel="noopener". */
  social: [
    { label: 'Architectural Diary', href: 'https://journal.example.org/cornerstone' },
    { label: 'Floorplan Archive', href: 'https://plans.example.org/cornerstone' },
    { label: 'Property Dispatches', href: 'https://social.example.org/cornerstone' },
  ],

  /** Top navigation items. */
  nav: [
    { label: 'Listings', href: '/listings/' },
    { label: 'Districts', href: '/districts/' },
    { label: 'Valuation', href: '/valuation/' },
    { label: 'Agents', href: '/agents/' },
    { label: 'Journal', href: '/journal/' },
    { label: 'About', href: '/about/' },
  ],

  /** Header & closing call-to-action buttons. */
  cta: {
    primary: { label: 'Book a valuation', href: '/valuation/' },
    secondary: { label: 'All listings', href: '/listings/' },
  },

  /** Thin survey dispatch bar above the header. Set `text` to '' to hide. */
  announcement: {
    text: 'Open-house weekend across Canal Quarter & Linden Hill · Saturday 11:00–15:00',
    href: '/listings/?type=sale',
  },

  /** Footer columns and colophon summary. */
  footer: {
    blurb:
      'Architectural residential sales, commercial studio lettings and laser-measured floorplan surveys across four urban districts.',
    columns: [
      {
        title: 'Inventory',
        links: [
          { label: 'All properties', href: '/listings/' },
          { label: 'Homes for sale', href: '/listings/?type=sale' },
          { label: 'Spaces to let', href: '/listings/?type=rent' },
          { label: 'Valuation estimator', href: '/valuation/' },
        ],
      },
      {
        title: 'Districts',
        links: [
          { label: 'District ledger', href: '/districts/' },
          { label: 'Canal Quarter', href: '/districts/canal-quarter/' },
          { label: 'Linden Hill', href: '/districts/linden-hill/' },
          { label: 'Foundry Wharf', href: '/districts/foundry-wharf/' },
          { label: 'Old Observatory', href: '/districts/old-observatory/' },
        ],
      },
      {
        title: 'Practice',
        links: [
          { label: 'Brokers & surveyors', href: '/agents/' },
          { label: 'Journal', href: '/journal/' },
          { label: 'RSS feed', href: '/journal/rss.xml' },
          { label: 'About Cornerstone', href: '/about/' },
          { label: 'Contact desk', href: '/contact/' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy policy', href: '/privacy/' },
          { label: 'Terms of business', href: '/terms/' },
          { label: 'Refund policy', href: '/refund/' },
        ],
      },
    ],
  },

  /**
   * Default parameters for the interactive Mortgage & Gross Rental Yield calculator.
   * Shown alongside a clear non-advisory disclaimer on listing pages.
   */
  calculator: {
    downPaymentPercent: 25,
    interestRatePercent: 4.2,
    termYears: 25,
    closingCostPercent: 2.8,
    annualExpensesPercent: 18,
    disclaimer:
      'Indicative estimate only. Figures reflect mathematical principal-and-interest or gross yield projections from your slider inputs and do not constitute financial, tax or lending advice.',
  },

  /**
   * Payments & developer featured-listing packages shown on /valuation/.
   * Paste hosted checkout links into `links[id]` to render direct payment buttons.
   * Leave a link empty ('') and no payment button is shown (falls back to a desk inquiry link).
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    packages: [
      {
        id: 'single-lot',
        code: 'PKG-01',
        name: 'Single Measured Lot',
        price: 850,
        unit: 'one-off survey & 90-day listing',
        summary: 'For private owners or architects releasing a single apartment, townhouse or studio.',
        features: [
          'On-site laser measurement & dimensioned SVG floorplan',
          'True compass orientation & seasonal daylighting audit',
          '90-day featured placement on district & main ledgers',
        ],
      },
      {
        id: 'courtyard-release',
        code: 'PKG-02',
        name: 'Courtyard Multi-Unit Release',
        price: 2400,
        unit: 'per building (up to 6 units)',
        summary: 'For small-scale residential conversions and infill developments needing unit-by-unit $/m² ledgers.',
        features: [
          'Measured floorplans & sun-path compass for up to 6 lots',
          'Dedicated building dossier & comparative $/m² schedule',
          'Four staffed Saturday open-house viewing sessions',
        ],
      },
      {
        id: 'commercial-campus',
        code: 'PKG-03',
        name: 'Workshop & Campus Mandate',
        price: 4200,
        unit: 'campaign retainer',
        summary: 'For creative industrial parks, studio wharves and mixed-use ground-floor commercial leases.',
        features: [
          'Clear-span ceiling, loading & three-phase power spec sheets',
          'Gross yield & lease-term modelling for prospective tenants',
          'Priority placement across commercial & district guides',
        ],
      },
    ],
    links: {
      'single-lot': '',
      'courtyard-release': '',
      'commercial-campus': '',
    } as Record<string, string>,
  },

  /**
   * Mortgage, structural survey & relocation affiliate partners.
   * Rendered with rel="sponsored nofollow noopener" and target="_blank".
   * Set to an empty array [] to hide the partner ledger completely.
   */
  partners: [
    {
      name: 'Meridian Heritage & Timber Finance',
      category: 'Mortgage Partner',
      summary:
        'Fixed-term residential and warehouse-conversion lending with rate reductions for Energy Rating A/B retrofits.',
      cta: 'Review indicative rate sheet',
      href: 'https://mortgages.example.org/cornerstone',
    },
    {
      name: 'Northhaven Laser & Acoustic Survey',
      category: 'Pre-Purchase Diagnostics',
      summary:
        'Independent structural moisture checks, airborne dB insulation tests and verified RICS-style area measurement.',
      cta: 'Inspect sample survey',
      href: 'https://survey.example.org/cornerstone',
    },
    {
      name: 'Lockhouse Fine Art & Studio Rigging',
      category: 'Relocation Partner',
      summary:
        'Stairwell hoist rigging, joinery protection and climate-controlled moves for residential lofts and workshops.',
      cta: 'Estimate move volume',
      href: 'https://relocate.example.org/cornerstone',
    },
  ],

  /** Markdown links pointing to these domains automatically receive rel="sponsored nofollow noopener". */
  affiliateHosts: ['mortgages.example.org', 'survey.example.org', 'relocate.example.org'],

  /** Form backend URL for contact & valuation appraisal forms. Empty = opens visitor's mail client. */
  formEndpoint: '',

  /**
   * Display advertising (optional, used on neighbourhood guides and journal essays).
   * Leave `adsenseClient` empty and zero ad scripts, slots or /ads.txt are emitted.
   */
  ads: {
    adsenseClient: '',
    slots: {
      guide: '',
      journal: '',
    } as Record<string, string>,
  },

  ogImage: '/og.png',
  themeColor: '#F4F3EE',
} as const;

export type Site = typeof site;

/** True while `site.url` still points to the example.com placeholder domain. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
