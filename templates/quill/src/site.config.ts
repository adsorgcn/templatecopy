/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE SETTINGS — the only file you need to edit to make this site your own.
 *  Articles, authors, topics, podcast episodes and legal pages live in
 *  src/content/. Colours and fonts live at the top of src/styles/global.css.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  /** Publication name. Shown in the masthead, titles, feeds and legal pages. */
  name: 'Lampblack',
  /** Short line under the name. */
  tagline: 'A Sunday review of reading, writing and the economy of words.',
  /** Default meta description (search results, link previews). 150–160 characters is ideal. */
  description:
    'Lampblack is an independent Sunday review: long essays on reading and writing, a weekly letter, the Wet Ink podcast and a membership that keeps it ad-light.',
  /**
   * Your real address, no trailing slash. While it is still https://example.com
   * every page says "noindex" and robots.txt blocks crawlers. Change it and
   * indexing switches on by itself.
   */
  url: 'https://example.com',
  /** Language of the site (html lang) and Open Graph locale. */
  lang: 'en',
  locale: 'en_US',
  /** Public contact address. Used on Contact, legal pages and as the mailto fallback for forms. */
  email: 'editors@example.com',
  /** Legal name shown in the footer and in the legal pages. */
  publisher: 'Lampblack Editions',
  /** Year the publication started (footer, about page). */
  founded: 2021,

  /** The little line above the nameplate on the home page. */
  edition: {
    volume: 'Vol. VI',
    cadence: 'Published on Sundays',
  },

  /** Main menu. `href` must be a page that exists. */
  nav: [
    { label: 'Essays', href: '/posts/' },
    { label: 'Topics', href: '/topics/' },
    { label: 'Podcast', href: '/podcast/' },
    { label: 'Letter', href: '/newsletter/' },
    { label: 'About', href: '/about/' },
  ],
  /** The vermilion button at the end of the menu. */
  navCta: { label: 'Become a member', href: '/membership/' },

  /** Footer columns. External links open in a new tab automatically. */
  footer: [
    {
      title: 'Read',
      links: [
        { label: 'All essays', href: '/posts/' },
        { label: 'Topics', href: '/topics/' },
        { label: 'Contributors', href: '/authors/' },
        { label: 'Your commonplace book', href: '/commonplace/' },
      ],
    },
    {
      title: 'Listen & subscribe',
      links: [
        { label: 'Wet Ink podcast', href: '/podcast/' },
        { label: 'The Sunday letter', href: '/newsletter/' },
        { label: 'Membership', href: '/membership/' },
        { label: 'RSS feed', href: '/rss.xml' },
      ],
    },
    {
      title: 'The house',
      links: [
        { label: 'About', href: '/about/' },
        { label: 'Contact', href: '/contact/' },
        { label: 'Privacy', href: '/privacy/' },
        { label: 'Terms', href: '/terms/' },
        { label: 'Refunds', href: '/refund/' },
      ],
    },
  ],

  /** Social profiles. Leave the list empty to hide the "Elsewhere" column. */
  social: [
    { label: 'Mastodon', href: 'https://social.example.org/@lampblack' },
    { label: 'Bluesky', href: 'https://sky.example.net/profile/lampblack' },
    { label: 'Instagram', href: 'https://photos.example.org/lampblack' },
  ],
  /** Handle used in Twitter/X cards, e.g. '@yourname'. Leave empty if you have none. */
  twitterHandle: '',

  /** Default share image (1200×630) in /public. Rebuild it with `npm run og`. */
  ogImage: '/og.png',

  /** Newsletter signup. Paste the form action URL from your email service; empty = the form opens the reader's email app instead. */
  newsletter: {
    formEndpoint: '',
    name: 'The Sunday Letter',
    schedule: 'Every Sunday, 7 a.m. in your time zone',
  },

  /** Contact form. Same rule: empty = mailto fallback to `email` above. */
  contactFormEndpoint: '',

  /**
   * Paid membership. Each plan's buttons open your checkout links in a new tab.
   * Put the payment links from whatever checkout you use into `monthlyUrl` / `yearlyUrl`.
   * A plan with price 0 is the free tier and links to the newsletter page.
   */
  membership: {
    /** Symbol printed before prices. */
    currency: '$',
    /** ISO code of the same currency, used in search-engine data. */
    currencyCode: 'USD',
    /** Which prices the switch shows first: 'yearly' or 'monthly'. */
    defaultPeriod: 'yearly',
    plans: [
      {
        id: 'reader',
        name: 'Reader',
        monthly: 0,
        yearly: 0,
        blurb: 'The Sunday letter and every essay, free to read.',
        perks: ['The Sunday letter', 'Every essay on the site', 'Wet Ink, the podcast', 'Your commonplace book'],
        monthlyUrl: '/newsletter/',
        yearlyUrl: '/newsletter/',
      },
      {
        id: 'member',
        name: 'Member',
        monthly: 7,
        yearly: 70,
        blurb: 'Keeps the essays long, the ads few and the writers paid.',
        perks: [
          'Everything in Reader',
          'The ad-free edition of every essay',
          'Members-only Thursday letter',
          'Early episodes and full transcripts',
          'A vote on next season’s commissions',
        ],
        monthlyUrl: 'https://pay.example.org/lampblack/member-monthly',
        yearlyUrl: 'https://pay.example.org/lampblack/member-yearly',
        featured: true,
      },
      {
        id: 'patron',
        name: 'Patron',
        monthly: 18,
        yearly: 180,
        blurb: 'For readers who want to fund a whole essay a year.',
        perks: [
          'Everything in Member',
          'Your name in the colophon',
          'A printed annual, posted once a year',
          'Two gift memberships to give away',
        ],
        monthlyUrl: 'https://pay.example.org/lampblack/patron-monthly',
        yearlyUrl: 'https://pay.example.org/lampblack/patron-yearly',
      },
    ],
    /** Gift membership checkout link. Empty = hide the gift block. */
    giftUrl: 'https://pay.example.org/lampblack/gift',
  },

  /**
   * Advertising. While `adsenseClient` is empty no ad code is loaded and no ad
   * slot is printed anywhere. Fill it (e.g. 'ca-pub-1234567890123456') and the
   * slot ids below, rebuild, and ads plus /ads.txt appear by themselves.
   */
  ads: {
    adsenseClient: '',
    slots: {
      articleFirst: '',
      articleSecond: '',
      archive: '',
    },
  },

  /** Shown under any affiliate or sponsored recommendation. */
  affiliateDisclosure:
    'Some links on our shelf are affiliate links. If you buy through them we may earn a small commission, at no cost to you. We only shelve things we have used for at least a month.',

  /** Podcast details. `platforms` are your show's pages on listening apps. */
  podcast: {
    name: 'Wet Ink',
    description:
      'Conversations with people who make words for a living — copy editors, translators, archivists, small-press printers — recorded at their desks.',
    platforms: [
      { label: 'Listen in your podcast app', href: 'https://podcasts.example.org/wet-ink' },
      { label: 'Listen on the web player', href: 'https://listen.example.net/wet-ink' },
    ],
  },
};

/** True while the address above is still the example placeholder. */
export const isPlaceholderSite = site.url.replace(/\/$/, '') === 'https://example.com';

export type SiteConfig = typeof site;
