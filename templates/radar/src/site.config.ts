/**
 * ONE FILE FOR EVERYTHING ABOUT THE SITE ITSELF.
 *
 * Change the name, address, e-mail, menus, forms, ads and payment links here.
 * Tools, categories, lists, articles, editors and legal pages live in src/content/.
 *
 * While `url` is still https://example.com every page is marked noindex and
 * robots.txt blocks crawlers. Put your real domain in `url` and indexing switches on.
 */

export const site = {
  /** Brand name, used in titles, the header, the footer and legal pages. */
  name: 'Sweepline',
  /** Short line shown under the brand and in the default share card. */
  tagline: 'AI tools, tested and plotted.',
  /** Default meta description for pages that do not set their own. */
  description:
    'Sweepline is an independent directory of AI tools. Every listing is used for thirty days by an editor, scored on a published method, and plotted on one map.',
  /** Your live address, without a trailing slash. */
  url: 'https://example.com',
  /** Language of the site (used for <html lang>). */
  lang: 'en',
  /** Public contact address. Also the fallback for every form when no endpoint is set. */
  email: 'desk@example.com',
  /** Name of the weekly newsletter. */
  newsletterName: 'The Sunday Sweep',
  /** Year the site started, shown in the footer. */
  since: 2024,

  /** Main menu. `href` must point at a page that exists. */
  nav: [
    { label: 'Directory', href: '/tools/' },
    { label: 'Sectors', href: '/categories/' },
    { label: 'Best-of lists', href: '/lists/' },
    { label: 'Field notes', href: '/blog/' },
    { label: 'Newsletter', href: '/newsletter/' },
  ],

  /** Footer link columns. */
  footer: [
    {
      title: 'Directory',
      links: [
        { label: 'All tools', href: '/tools/' },
        { label: 'Sectors', href: '/categories/' },
        { label: 'Best-of lists', href: '/lists/' },
        { label: 'Submit a tool', href: '/submit/' },
      ],
    },
    {
      title: 'Read',
      links: [
        { label: 'Field notes', href: '/blog/' },
        { label: 'Newsletter', href: '/newsletter/' },
        { label: 'RSS feed', href: '/rss.xml' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about/' },
        { label: 'Advertise', href: '/advertise/' },
        { label: 'Contact', href: '/contact/' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy', href: '/privacy/' },
        { label: 'Terms', href: '/terms/' },
        { label: 'Refunds', href: '/refund/' },
      ],
    },
  ],

  /** Social profiles. Leave the list empty to hide the row. */
  social: [
    { label: 'Social', handle: '@sweepline', href: 'https://social.example.net/@sweepline' },
    { label: 'Community', handle: 'forum', href: 'https://forum.example.org/c/sweepline' },
    { label: 'Video', handle: 'channel', href: 'https://video.example.net/sweepline' },
  ],

  /**
   * Form endpoints (any service that accepts a normal HTML form POST).
   * Empty = the form opens the visitor's mail app addressed to `email`.
   */
  forms: {
    contact: '',
    submit: '',
    newsletter: '',
  },

  /**
   * Display ads. Leave `adsenseClient` empty and no ad code is loaded anywhere.
   * Fill it (looks like ca-pub-0000000000000000) and every <AdSlot> starts rendering,
   * the ad script is added to <head> and /ads.txt is generated.
   */
  ads: {
    adsenseClient: '',
    slots: {
      home: '',
      directory: '',
      article: '',
    },
  },

  /** Shown under every "Visit" button that uses an affiliate link. */
  affiliateNote: 'Affiliate link. We may earn a commission; it never changes a score.',

  /**
   * Paid listings. Each `payUrl` is a hosted checkout or payment link you create
   * with whichever payment provider you use. Empty `payUrl` = button links to /contact/.
   */
  submitTiers: [
    {
      id: 'standard',
      name: 'Standard review',
      price: 'Free',
      cadence: '6–8 weeks in the queue',
      points: ['Thirty-day test by an editor', 'Listed whatever the score', 'One free re-test a year'],
      payUrl: '',
    },
    {
      id: 'fast-track',
      name: 'Fast-track review',
      price: '$149',
      cadence: 'Testing starts within 10 working days',
      points: ['Same thirty-day test, same method', 'Written feedback before publishing', 'Score is never guaranteed'],
      payUrl: 'https://pay.example.net/sweepline/fast-track',
    },
  ],

  /** Advertising page: audience numbers and the placements you sell. */
  advertise: {
    stats: [
      { value: '48,000', label: 'monthly readers' },
      { value: '11,400', label: 'newsletter subscribers' },
      { value: '61%', label: 'buy software for a team' },
      { value: '4m 20s', label: 'average time on a tool page' },
    ],
    placements: [
      {
        id: 'directory',
        name: 'Sponsored contact',
        price: '$390',
        unit: 'per week',
        detail: 'Your listed tool pinned to the top of its sector and the directory, marked as sponsored.',
        payUrl: 'https://pay.example.net/sweepline/sponsored-contact',
      },
      {
        id: 'newsletter',
        name: 'Newsletter feature',
        price: '$520',
        unit: 'per issue',
        detail: 'One clearly labelled paragraph and link in The Sunday Sweep, sent to every subscriber.',
        payUrl: 'https://pay.example.net/sweepline/newsletter',
      },
      {
        id: 'list',
        name: 'Best-of list partner',
        price: '$860',
        unit: 'per month',
        detail: 'A labelled partner panel under one best-of list. The ranking itself is not for sale.',
        payUrl: 'https://pay.example.net/sweepline/list-partner',
      },
    ],
  },
} as const;

export type SiteConfig = typeof site;

/** True while the address is still the placeholder: pages get noindex, robots.txt blocks all. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
