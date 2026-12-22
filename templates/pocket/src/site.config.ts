/**
 * site.config.ts — every site-wide setting you normally change lives here.
 *
 * Update your application name, domain, contact addresses, download package URLs
 * and checkout links below, then run `npm run build`. Pages, SEO tags, robots.txt,
 * llms.txt and ads.txt all read from this single file.
 *
 * While `url` is still https://example.com every page is marked noindex and
 * robots.txt blocks crawlers. Switch `url` to your live domain to enable indexing.
 */

export type FormFactorId = 'handset' | 'slate' | 'desktop';

export interface PlatformDownload {
  id: FormFactorId;
  /** Short hardware form-factor tab label. */
  switchLabel: string;
  /** Generic platform name shown on buttons and download cards. */
  label: string;
  /** Primary button label when this form factor is selected. */
  primaryCta: string;
  /** Secondary package or mirror label. */
  directLabel: string;
  /** Primary store or installer URL. */
  href: string;
  /** Secondary direct archive or package URL. */
  directHref: string;
  /** Input / shortcut hint shown beneath the live hardware frame. */
  shortcutHint: string;
}

export const site = {
  /** Application name shown in the header, titles, share cards and policies. */
  name: 'Sundial',
  /** One-line positioning used in the home title, footer and OG card. */
  tagline: 'One quiet screen for the single task you owe today',
  /** Default meta description (120–160 characters). */
  description:
    'Sundial is a local-first daily focus, interval timer and plain-text log application for handsets, pocket slates and desktop workstations.',
  /** Live site URL, without a trailing slash. */
  url: 'https://example.com',
  /** BCP-47 language tag for <html lang>. */
  lang: 'en',
  /** Primary contact email used across contact, legal pages and mailto fallbacks. */
  email: 'hello@example.com',
  /** Department addresses on /contact/. Leave any string empty to hide it. */
  emails: {
    support: 'support@example.com',
    licenses: 'licenses@example.com',
    security: 'security@example.com',
  },
  /** Legal entity shown in the footer, structured data and policy pages. */
  company: {
    legalName: 'Sundial Software Co.',
    address: '214 Mercer Courtyard, Unit 3B, Burlington, VT 05401, United States',
    founded: 2024,
  },
  /** Current shipping build metadata shown in the hero stamp and download header. */
  release: {
    version: '2.4.0',
    codename: 'Solstice',
    date: '2026-12-10',
    channel: 'Stable',
  },
  /**
   * Direct download & store links keyed by form factor.
   * When the visitor flips the hero form-factor switch, primary download buttons
   * update to match the active chassis.
   */
  downloads: {
    handset: {
      id: 'handset',
      switchLabel: 'Handset · Touch',
      label: 'Handset (Touch OS)',
      primaryCta: 'Get for Handset',
      directLabel: 'Direct Signed Package (.pkg)',
      href: 'https://downloads.example.org/store/sundial-handset',
      directHref: 'https://downloads.example.org/sundial/2.4.0/sundial-handset-2.4.0.pkg',
      shortcutHint: 'Touch gesture: drag dial rim to set minutes · swipe right to complete task',
    },
    slate: {
      id: 'slate',
      switchLabel: 'Slate · Split',
      label: 'Pocket Slate (Tablet)',
      primaryCta: 'Get for Pocket Slate',
      directLabel: 'Direct Slate Bundle (.pkg)',
      href: 'https://downloads.example.org/store/sundial-slate',
      directHref: 'https://downloads.example.org/sundial/2.4.0/sundial-slate-2.4.0.pkg',
      shortcutHint: 'Split-pane mode: live Markdown preview beside Focus Dial · ⌘Enter to log',
    },
    desktop: {
      id: 'desktop',
      switchLabel: 'Desktop · Window',
      label: 'Desktop (arm64 / x64)',
      primaryCta: 'Download Desktop Build',
      directLabel: 'Portable Archive (.tar.zst)',
      href: 'https://downloads.example.org/sundial/2.4.0/sundial-desktop-universal-2.4.0.bin',
      directHref: 'https://downloads.example.org/sundial/2.4.0/sundial-portable-2.4.0.tar.zst',
      shortcutHint: 'Keyboard-first: ⌘K command bar · Space to start or pause dial · ⌘M view raw .md',
    },
  } satisfies Record<FormFactorId, PlatformDownload>,

  /** External profiles. Always opened in a new tab with rel="noopener". */
  social: [
    { label: 'Social Feed', href: 'https://social.example.org/sundial' },
    { label: 'Source Code', href: 'https://code.example.org/sundial' },
    { label: 'Community Forum', href: 'https://forum.example.org/sundial' },
  ],

  /** Top navigation bar links. */
  nav: [
    { label: 'Download', href: '/download/' },
    { label: 'Pricing', href: '/pricing/' },
    { label: 'Changelog', href: '/changelog/' },
    { label: 'Manual', href: '/help/' },
    { label: 'Blog', href: '/blog/' },
  ],

  /** Optional thin release banner at the top of the page. Set `text` to '' to hide. */
  announcement: {
    text: 'Sundial 2.4 Solstice — Sub-millisecond radial dial & encrypted peer folder sync',
    href: '/changelog/solstice-peer-sync/',
  },

  /** Footer summary and link columns. */
  footer: {
    blurb:
      'Calm, local-first software for people who owe one honest piece of work today. Built without telemetry, accounts or cloud lock-in.',
    columns: [
      {
        title: 'Application',
        links: [
          { label: 'Download builds', href: '/download/' },
          { label: 'Pricing & lifetime key', href: '/pricing/' },
          { label: 'Release changelog', href: '/changelog/' },
          { label: 'Changelog RSS', href: '/changelog/rss.xml' },
        ],
      },
      {
        title: 'Manual & Essays',
        links: [
          { label: 'User manual', href: '/help/' },
          { label: 'Plain-text file spec', href: '/help/plaintext-backup-format/' },
          { label: 'Offline license keys', href: '/help/offline-license-activation/' },
          { label: 'Engineering blog', href: '/blog/' },
        ],
      },
      {
        title: 'Studio',
        links: [
          { label: 'About the studio', href: '/about/' },
          { label: 'Contact & support', href: '/contact/' },
          { label: 'Blog RSS', href: '/blog/rss.xml' },
          { label: 'Build status', href: 'https://status.example.org/sundial' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy policy', href: '/privacy/' },
          { label: 'Terms of license', href: '/terms/' },
          { label: 'Refund policy', href: '/refund/' },
        ],
      },
    ],
  },

  /**
   * License & subscription checkout links.
   * Keys match `id` in src/content/plans/*.json.
   * When a link is empty, buttons fall back cleanly to `/download/?plan=<id>`.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    refundDays: 30,
    links: {
      free: '',
      pro: '',
      lifetime: '',
    } as Record<string, string>,
  },

  /** Hosts in Markdown links that automatically receive rel="sponsored nofollow noopener". */
  affiliateHosts: ['hardware.example.org'] as readonly string[],

  /** Contact form POST endpoint. Leave empty to open a pre-filled mailto message. */
  formEndpoint: '',

  /**
   * Optional advertising on blog & manual articles.
   * Leave `adsenseClient` empty to output zero ad scripts, zero slots and no /ads.txt.
   */
  ads: {
    adsenseClient: '',
    slots: {
      article: '',
      manual: '',
    } as Record<string, string>,
  },
} as const;

export type Site = typeof site;

/** True while the site is still configured with the example.com placeholder domain. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
