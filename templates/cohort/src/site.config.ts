// ─────────────────────────────────────────────────────────────────────────────
// Everything about your school that is not a course, path, teacher or article
// lives in this one file. Change the values, keep the keys.
// Courses, paths, teachers, posts, plans, FAQs, testimonials and legal pages
// are Markdown / JSON files in src/content/.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  // Your real domain, no trailing slash. While it is still https://example.com
  // every page says "noindex" and robots.txt blocks crawlers, so a half-finished
  // copy never ends up in search. Put your domain here and indexing opens up.
  url: 'https://example.com',

  name: 'Fernstep',
  // Short line shown next to the logo in the footer and in the browser title.
  tagline: 'Cohort courses for one-person businesses',
  // Default description for search results and link previews (about 150 characters).
  description:
    'Fernstep runs small, live cohort courses in the practical skills behind a one-person business: writing, search, pricing and automation.',
  // Language and region: used for <html lang>, dates and prices.
  lang: 'en',
  locale: 'en-US',
  currency: 'USD',
  // Home page opening. The accent line gets the dashed coral underline.
  // The share image (public/og.png) uses the same words: run `npm run og` after changing them.
  hero: {
    eyebrow: 'Live cohort courses',
    title: 'Skills are climbed,',
    accent: 'not downloaded.',
    lead: 'Fernstep runs small, live courses in the practical skills behind a one-person business: writing people pay for, search traffic, pricing and automation. Twelve to sixteen people, one teacher who does the work for a living, and a demo day on the calendar.',
  },

  // Year the school started (shown in the footer and in structured data).
  founded: 2021,

  // Where messages go. Used on the contact page, legal pages and the footer.
  email: 'hello@example.com',
  // Optional form backend (any service that accepts a POST). Leave empty and the
  // contact form falls back to opening the visitor's email app.
  formEndpoint: '',

  // Default checkout link. Every course, path and plan can set its own
  // `checkout` link; anything that does not falls back to this one.
  payments: {
    checkoutUrl: 'https://pay.example.net/fernstep/checkout',
    // Shown under every buy button.
    note: '14-day refund on every cohort. Taxes calculated at checkout.',
    refundDays: 14,
  },

  // Cohort defaults used when a course does not say otherwise.
  cohort: {
    seats: 12,
    // Hours a week the pace planner starts from if a course has no `hoursPerWeek`.
    defaultHoursPerWeek: 5,
    // Months that recordings and feedback stay open after a cohort ends.
    accessMonths: 12,
  },

  // Ads. Leave adsenseClient empty and no ad code or ad slot is printed at all.
  // Fill it (for example 'ca-pub-1234567890123456') and the slots below appear,
  // the ad script loads, and /ads.txt is generated.
  ads: {
    adsenseClient: '',
    slots: {
      article: '',
      lesson: '',
    },
  },

  // Small print next to affiliate links (pack lists on course pages, posts).
  affiliateNote: 'Some kit links are affiliate links. They cost you nothing and never change what we recommend.',

  // Top navigation. `href` must be a path on this site.
  nav: [
    { label: 'Courses', href: '/courses/' },
    { label: 'Paths', href: '/paths/' },
    { label: 'Teachers', href: '/teachers/' },
    { label: 'Pricing', href: '/pricing/' },
    { label: 'Journal', href: '/blog/' },
  ],
  // The button at the right of the header.
  headerCta: { label: 'Join a cohort', href: '/courses/' },

  // Footer columns.
  footer: {
    blurb:
      'Small groups, real deadlines, teachers who do the work for a living. Four to six weeks from trailhead to demo day.',
    columns: [
      {
        title: 'Learn',
        links: [
          { label: 'All courses', href: '/courses/' },
          { label: 'Learning paths', href: '/paths/' },
          { label: 'Teachers', href: '/teachers/' },
          { label: 'Pricing', href: '/pricing/' },
        ],
      },
      {
        title: 'School',
        links: [
          { label: 'About', href: '/about/' },
          { label: 'Journal', href: '/blog/' },
          { label: 'Contact', href: '/contact/' },
          { label: 'RSS feed', href: '/rss.xml' },
        ],
      },
      {
        title: 'Small print',
        links: [
          { label: 'Privacy', href: '/privacy/' },
          { label: 'Terms', href: '/terms/' },
          { label: 'Refunds', href: '/refund/' },
        ],
      },
    ],
  },

  // Social profiles. External links always open in a new tab.
  social: [
    { label: 'Newsletter', href: 'https://letters.example.org/fernstep' },
    { label: 'Video', href: 'https://video.example.org/@fernstep' },
    { label: 'Community', href: 'https://forum.example.net/c/fernstep' },
  ],
} as const;

export type Site = typeof site;
