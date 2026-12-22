/**
 * site.config.ts — every site-wide setting lives in this single file.
 *
 * Update the brand name, live URL, contact emails, payment links, affiliate
 * partners and optional AdSense publisher ID below, then run `npm run build`.
 *
 * While `url` remains https://example.com every page emits `noindex, nofollow`
 * and /robots.txt blocks crawlers. Replace `url` with your live domain to open indexing.
 */

export interface AffiliatePartner {
  id: string;
  name: string;
  tagline: string;
  badge: string;
  href: string;
}

export const site = {
  /** Registry / brand name shown in the header, titles, share image and legal pages. */
  name: 'Skillloom',
  /** Short hardware-stencil label shown next to the wordmark. */
  edition: 'SPEC v2.4',
  /** Tagline used on the home page title and OpenGraph cards. */
  tagline: 'Verified skills and protocol servers for every coding agent',
  /** Default meta description (120–160 characters). */
  description:
    'Skillloom is an open-spec registry of audited agent skills, MCP protocol servers and deterministic prompt workflows under 500 tokens.',
  /** Live production origin without trailing slash. */
  url: 'https://example.com',
  /** Primary BCP-47 language tag applied to <html lang>. */
  lang: 'en',
  /** Main contact address used on legal pages and mailto form fallbacks. */
  email: 'hello@example.com',
  /** Department addresses on /contact/. Leave any value empty to hide that card. */
  emails: {
    publishers: 'publishers@example.com',
    support: 'support@example.com',
    security: 'security@example.com',
  },
  /** Legal entity referenced in the footer, structured data and /privacy/, /terms/, /refund/. */
  company: {
    legalName: 'Skillloom Registry Inc.',
    address: '742 Foundry Row, Suite 4B, Tacoma, WA 98402, United States',
    founded: 2025,
  },
  /** External repository & community profiles (opened in a new tab with rel="noopener"). */
  social: [
    { label: 'Source', href: 'https://code.example.org/skillloom' },
    { label: 'Updates', href: 'https://social.example.org/skillloom' },
    { label: 'Forum', href: 'https://discuss.example.org/skillloom' },
    { label: 'Status', href: 'https://status.example.org/skillloom' },
  ],
  /** Primary navigation bar. */
  nav: [
    { label: 'Registry', href: '/skills/' },
    { label: 'Pro Bundles', href: '/bundles/' },
    { label: 'Open Spec', href: '/spec/' },
    { label: 'Submit', href: '/submit/' },
    { label: 'Blog', href: '/blog/' },
    { label: 'About', href: '/about/' },
  ],
  /** Header and closing call-to-action buttons. */
  cta: {
    primary: { label: 'Explore skills', href: '/skills/' },
    secondary: { label: 'Submit package', href: '/submit/' },
  },
  /** Top rack readout bar. Set `text` to '' to hide it completely. */
  announcement: {
    text: 'Manifest Spec v2.4: zero-trust capability declarations and 500-token context budgets.',
    href: '/spec/',
  },
  /** Footer columns and summary blurb. */
  footer: {
    blurb:
      'Audited agent skills, local MCP protocol servers and deterministic workflows built to run inside strict capability boundaries.',
    columns: [
      {
        title: 'Registry',
        links: [
          { label: 'All skills & servers', href: '/skills/' },
          { label: 'MCP servers', href: '/skills/?kind=mcp-server' },
          { label: 'Offline-safe packages', href: '/skills/?perm=offline-safe' },
          { label: 'Pro workflow bundles', href: '/bundles/' },
        ],
      },
      {
        title: 'Publishers',
        links: [
          { label: 'Manifest Spec v2.4', href: '/spec/' },
          { label: 'Submit a skill', href: '/submit/' },
          { label: 'Featured slots', href: '/submit/#pricing' },
          { label: 'RSS feed', href: '/blog/rss.xml' },
        ],
      },
      {
        title: 'Organization',
        links: [
          { label: 'About Skillloom', href: '/about/' },
          { label: 'Engineering blog', href: '/blog/' },
          { label: 'Contact & security', href: '/contact/' },
          { label: 'Registry status', href: 'https://status.example.org/skillloom' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy policy', href: '/privacy/' },
          { label: 'Terms of use', href: '/terms/' },
          { label: 'Refund policy', href: '/refund/' },
        ],
      },
    ],
  },

  /**
   * Payments. Paste hosted checkout URLs from your payment provider here.
   * Keys match bundle IDs in `src/content/bundles/*.json` plus `featured-slot` on `/submit/`.
   * Leave a link empty ('') to route inquiries cleanly to /contact/ or #submit-form.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    featuredSlotMonthly: 199,
    links: {
      'ship-pack': '',
      'audit-pack': '',
      'studio-all-access': '',
      'featured-slot': '',
    } as Record<string, string>,
  },

  /**
   * Sponsored compute / sandbox / API runtime affiliate links (`rel="sponsored noopener"`).
   * Empty the array or clear an entry's `href` to hide affiliate recommendations site-wide.
   */
  affiliates: [
    {
      id: 'ironbox',
      name: 'Ironbox MicroVM',
      tagline: 'Ephemeral rootless micro-sandboxes for network-enabled MCP servers with sub-40ms cold boot.',
      badge: 'Sandbox Compute Partner',
      href: 'https://sandbox.example.org/ironbox',
    },
    {
      id: 'relayedge',
      name: 'RelayEdge Schema Gateway',
      tagline: 'Zero-retention HTTP stream proxy with egress host pinning and cryptographic audit logs.',
      badge: 'Gateway Infrastructure Partner',
      href: 'https://gateway.example.org/relayedge',
    },
  ] as AffiliatePartner[],

  /** Form backend endpoint for /contact/ and /submit/. Empty = opens visitor's mail client via mailto:. */
  formEndpoint: '',

  /**
   * Advertising. Leave `adsenseClient` empty ('') and zero ad scripts, slots or /ads.txt are emitted.
   * Fill with e.g. 'ca-pub-0000000000000000' to enable AdSlot placements and generate /ads.txt.
   */
  ads: {
    adsenseClient: '',
    slots: {
      article: '',
      directory: '',
    } as Record<string, string>,
  },
} as const;

export type Site = typeof site;

/** True while `site.url` still points to the example.com placeholder domain. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
