/**
 * site.config.ts — every practice-level setting lives in this single file.
 *
 * Replace the practice name, domain, contact details, opening hours, booking URL
 * and package payment links below, then run `npm run build`.
 *
 * While `url` remains https://example.com, every page outputs noindex and
 * robots.txt blocks crawlers. Changing `url` to your live domain enables indexing.
 */

export const site = {
  /** Practice name shown in header, titles, share cards and structured data. */
  name: 'Birchroom',
  /** Short editorial tagline used on the home page and share card. */
  tagline: 'An unhurried hour for backs, shoulders and knees',
  /** Default meta description (keep between 110 and 160 characters). */
  description:
    'Birchroom is a quiet daylight physiotherapy and movement practice offering one-on-one 60-minute care for backs, shoulders, knees and desk posture.',
  /** Live canonical URL without trailing slash. */
  url: 'https://example.com',
  /** Primary human language tag for <html lang>. */
  lang: 'en',
  /** Locale for dates and currency formatting. */
  locale: 'en-US',
  /** Main reception email. Used on contact, legal pages and form fallback. */
  email: 'hello@example.com',
  /** Reception telephone (fictional 555-01XX range in demo). Leave empty to hide. */
  phone: '+1 (555) 014-8290',
  /** Optional department emails. Leave empty to fall back to `email`. */
  emails: {
    bookings: 'bookings@example.com',
    billing: 'billing@example.com',
  },
  /** Legal practice details used in footer, policies and MedicalClinic JSON-LD. */
  company: {
    legalName: 'Birchroom Practice Ltd.',
    address: '28 Linden Mews, Ground Floor, Northbridge, NB 04102',
    neighbourhood: 'Linden Mews & Canal Walk',
    founded: 2021,
    registrationNote: 'Registered Physiotherapy & Movement Practice · Itemized receipts issued after every session',
  },
  /** Notice window in hours for free rescheduling or cancellation. */
  cancellationHours: 24,
  /** Weekly opening hours shown on /contact/, /book/ and footer summary. */
  hours: [
    { days: 'Monday – Thursday', time: '07:30 – 19:30', note: 'Early desk-posture & evening runner slots' },
    { days: 'Friday', time: '07:30 – 17:30', note: 'Full evaluations & movement room open' },
    { days: 'Saturday', time: '08:30 – 14:30', note: 'Quiet weekend sessions by appointment' },
    { days: 'Sunday & Holidays', time: 'Closed', note: 'Rooms aired and rested' },
  ],
  /**
   * External online booking system URL (optional).
   * Leave empty to route every "Book" button to the built-in /book/ request form
   * with the selected treatment and coverage tier pre-filled.
   */
  bookingUrl: '',
  /** Static form backend endpoint (optional). Empty = opens visitor's mail client with pre-formatted summary. */
  formEndpoint: '',
  /** External hosts in Markdown that should receive rel="sponsored nofollow noopener". */
  affiliateHosts: ['gear.example.org'],
  /** Social or community profiles. External links open in a new tab. */
  social: [
    { label: 'Instagram', href: 'https://social.example.org/birchroom' },
    { label: 'Field Notes', href: 'https://notes.example.org/birchroom' },
    { label: 'Canal Run Club', href: 'https://runclub.example.org/birchroom' },
  ],
  /** Primary header navigation. */
  nav: [
    { label: 'Treatments', href: '/treatments/' },
    { label: 'Practitioners', href: '/team/' },
    { label: 'Care Guides', href: '/guides/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ],
  /** Primary & secondary calls to action. */
  cta: {
    primary: { label: 'Book a visit', href: '/book/' },
    secondary: { label: 'Estimate your fee', href: '/#triage' },
  },
  /** Calm top daylight bar. Set `text` to '' to hide completely. */
  announcement: {
    text: '07:30 morning appointments open Tuesday to Friday · One patient per room, always',
    href: '/book/',
  },
  /** Footer columns and short colophon blurb. */
  footer: {
    blurb:
      'Four sunlit ground-floor rooms on Linden Mews. One practitioner for the entire hour, plain-spoken reasoning, and three home movements you will actually keep doing.',
    columns: [
      {
        title: 'Care',
        links: [
          { label: 'All treatments', href: '/treatments/' },
          { label: 'Meet the team', href: '/team/' },
          { label: 'Fees & packages', href: '/book/' },
          { label: 'First-visit triage', href: '/#triage' },
        ],
      },
      {
        title: 'Home Guides',
        links: [
          { label: 'Movement library', href: '/guides/' },
          { label: 'What to bring', href: '/#bring' },
          { label: 'Patient FAQ', href: '/#faq' },
          { label: 'Guides RSS feed', href: '/guides/rss.xml' },
        ],
      },
      {
        title: 'Practice',
        links: [
          { label: 'Our rooms & calm care', href: '/about/' },
          { label: 'Accessibility', href: '/about/#accessibility' },
          { label: 'Hours & directions', href: '/contact/' },
        ],
      },
      {
        title: 'Policies',
        links: [
          { label: 'Privacy policy', href: '/privacy/' },
          { label: 'Terms of care', href: '/terms/' },
          { label: 'Cancellation & refunds', href: '/refund/' },
        ],
      },
    ],
  },
  /**
   * Multi-session treatment packs & gift vouchers.
   * Keys match `id` in `src/content/packages/*.json`.
   * Leave a link empty to route buyers to `/book/?package=<id>#request-visit` instead of showing a dead button.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    links: {
      'five-session-pack': '',
      'ten-session-pack': '',
      'gift-hour-voucher': '',
    } as Record<string, string>,
  },
  /**
   * Optional AdSense configuration for local SEO care guides.
   * When `adsenseClient` is empty, zero ad scripts, zero slots and no /ads.txt are output.
   */
  ads: {
    adsenseClient: '',
    slots: {
      guide: '',
    } as Record<string, string>,
  },
  /** Browser theme color matching --color-linen. */
  themeColor: '#F8F4EC',
} as const;

export type Site = typeof site;

/** True while the template still uses the placeholder example.com domain. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
