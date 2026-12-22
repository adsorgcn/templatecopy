/**
 * site.config.ts — every setting a show owner or station producer changes lives here.
 *
 * Edit the show name, live domain, contact addresses, RSS/directory links,
 * membership checkout URLs, sponsor booking links and AdSense ID below, then run `npm run build`.
 *
 * While `url` is still https://example.com every page outputs `noindex, nofollow`
 * and `/robots.txt` blocks crawlers. Switch `url` to your real domain to unlock indexing.
 */

export const site = {
  /** Show or network name shown in the console header, page titles and legal pages. */
  name: 'Nightband',
  /** Short broadcast line used in the home title, footer and Open Graph card. */
  tagline: 'Weekly conversations on craft, sound and slow machines',
  /** Default meta description (120–160 characters). */
  description:
    'Nightband is an independent late-evening audio show and studio dispatch on instrument makers, acoustic rooms, analog tape craft and patient tools.',
  /** Live address without a trailing slash. */
  url: 'https://example.com',
  /** Primary language of the site (<html lang>). */
  lang: 'en',
  /** Main studio inbox. Used on legal pages, footer and as form fallback. */
  email: 'hello@example.com',
  /** Dedicated desks shown on /contact/ and /sponsors/. Leave empty to hide. */
  emails: {
    studio: 'studio@example.com',
    sponsors: 'sponsors@example.com',
    members: 'members@example.com',
  },
  /** Legal entity shown in footer, schema.org Organization and policy pages. */
  company: {
    legalName: 'Nightband Broadcast Co.',
    address: '218 Dockside Way, Room 3B, Halifax, NS B3H 1J4, Canada',
    founded: 2022,
  },
  /** Broadcast console metadata displayed in the studio header and deck readouts. */
  station: {
    callSign: 'NB-04 · ROOM 3B',
    cadence: 'Thursdays · 22:00 UTC',
    audioSpec: '48.0 kHz · -16 LUFS',
  },
  /**
   * Podcast feeds and open directories. External links open in a new tab.
   * Replace placeholder example.org directory links with your live feed listings.
   */
  feeds: [
    { label: 'RSS Audio Feed', href: '/episodes/rss.xml' },
    { label: 'Pocket Pod Catcher', href: 'https://feeds.example.org/nightband/catcher' },
    { label: 'Open Directory', href: 'https://feeds.example.org/nightband/directory' },
    { label: 'Direct OPML', href: 'https://feeds.example.org/nightband/network.opml' },
  ],
  /** Social profiles in the footer. External links always open in a new tab. */
  social: [
    { label: 'Fediverse', href: 'https://social.example.org/@nightband' },
    { label: 'Studio Log', href: 'https://notes.example.org/nightband' },
    { label: 'Field Archive', href: 'https://archive.example.org/nightband' },
  ],
  /** Primary navigation links. */
  nav: [
    { label: 'Episodes', href: '/episodes/' },
    { label: 'Schedule', href: '/schedule/' },
    { label: 'Membership', href: '/membership/' },
    { label: 'Sponsors', href: '/sponsors/' },
    { label: 'About', href: '/about/' },
  ],
  /** Header and closing CTA buttons. */
  cta: {
    primary: { label: 'Join Club', href: '/membership/' },
    secondary: { label: 'RSS Feed', href: '/episodes/rss.xml' },
    sponsor: { label: 'Sponsor an episode', href: '/sponsors/' },
  },
  /** Thin studio bulletin bar above the header. Set `text` to '' to hide it. */
  announcement: {
    text: 'On tape now: EP. 048 — Half-Speed Lacquer Cutting & Quiet Lathes with Kieran Hale',
    href: '/episodes/half-speed-lacquer-cutting/',
  },
  /** Footer link columns. */
  footer: {
    blurb:
      'Recorded live to two-track in Halifax. Weekly interviews, field dispatches and full searchable transcripts without tracking scripts.',
    columns: [
      {
        title: 'Broadcast',
        links: [
          { label: 'All Episodes', href: '/episodes/' },
          { label: 'Weekly Schedule', href: '/schedule/' },
          { label: 'RSS Audio Feed', href: '/episodes/rss.xml' },
          { label: 'Sponsor Deck', href: '/sponsors/' },
        ],
      },
      {
        title: 'Listeners',
        links: [
          { label: 'Nightband Club', href: '/membership/' },
          { label: 'Pitch a Guest', href: '/contact/?topic=guest' },
          { label: 'Listener Voicemail', href: '/contact/?topic=voicemail' },
        ],
      },
      {
        title: 'Studio',
        links: [
          { label: 'About & Hosts', href: '/about/' },
          { label: 'Signal Chain', href: '/about/#signal-chain' },
          { label: 'Contact Desk', href: '/contact/' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy Policy', href: '/privacy/' },
          { label: 'Terms of Use', href: '/terms/' },
          { label: 'Refund Policy', href: '/refund/' },
        ],
      },
    ],
  },
  /**
   * Payments for listener memberships and direct sponsor slot reservations.
   * Leave any link empty to route cleanly to `/contact/` with the topic pre-selected.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    links: {
      listener: { monthly: '', annual: '' },
      club: { monthly: '', annual: '' },
      patron: { monthly: '', annual: '' },
    } as Record<string, { monthly: string; annual: string }>,
    sponsorLinks: {
      preroll: '',
      midroll: '',
      season: '',
    } as Record<string, string>,
  },
  /** Domains in Markdown show notes that automatically receive `rel="sponsored noopener"`. */
  affiliateHosts: ['gear.example.org', 'books.example.org', 'press.example.org'],
  /** Contact form POST endpoint. Empty = opens visitor mail client via mailto:. */
  formEndpoint: '',
  /**
   * Advertising on long-form episode transcripts.
   * Leave `adsenseClient` empty and zero ad scripts or ad slots are emitted.
   * Fill e.g. 'ca-pub-0000000000000000' to enable AdSlot and generate `/ads.txt`.
   */
  ads: {
    adsenseClient: '',
    slots: {
      transcript: '',
    } as Record<string, string>,
  },
} as const;

export type Site = typeof site;

/** True while the site still uses the placeholder domain. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
