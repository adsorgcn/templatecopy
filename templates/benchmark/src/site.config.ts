/**
 * site.config.ts — every setting a site owner normally changes lives here.
 *
 * Change the name, live web address, contact emails, affiliate hosts, and
 * payment or sponsorship checkout links below, then run `npm run build`.
 * Pages, SEO tags, robots.txt, llms.txt, and ads.txt all read from this file.
 *
 * While `url` is still https://example.com every page is marked noindex and
 * robots.txt blocks crawlers. Put your real domain in and indexing turns on.
 */

export const site = {
  /** Brand / lab name shown in the header, titles, and legal pages. */
  name: 'Scalebench',
  /** Tagline used on the home page title, calibration header, and OG card. */
  tagline: 'Every inference engine and cloud store, measured on the same harness',
  /** Default meta description (keep between 120 and 160 characters). */
  description:
    'Scalebench is an independent testing laboratory benchmarking 10 cloud data stores and inference engines weekly on identical bare-metal harnesses with 95% confidence intervals.',
  /** Your live domain address, without a trailing slash. */
  url: 'https://example.com',
  /** Primary document language (used on <html lang>). */
  lang: 'en',
  /** Main contact email. Used on /contact/, legal pages, and mailto fallbacks. */
  email: 'hello@example.com',
  /** Departmental contact addresses shown on /contact/. Leave empty to hide. */
  emails: {
    methodology: 'lab@example.com',
    partnerships: 'sponsors@example.com',
    corrections: 'audit@example.com',
  },
  /** Legal operating entity used in footer, JSON-LD, and policy documents. */
  company: {
    legalName: 'Scalebench Research Inc.',
    address: '280 Calibration Way, Bay 4, Vancouver, BC V6B 1A9, Canada',
    founded: 2024,
  },
  /** Current reproducible laboratory harness calibration metadata. */
  harness: {
    cycle: 'Cycle 2026-W51',
    version: 'v4.2.1',
    runsPerPoint: 50,
    confidenceLevel: '95% CI',
    cpu: '64-Core Server x86_64 @ 3.7 GHz ( governor: performance )',
    memory: '256 GiB ECC DDR5-5600 ( NUMA pinned )',
    storage: '2 × 3.84 TB Enterprise Gen5 NVMe ( direct O_DIRECT )',
    network: '25 GbE Isolated Leaf-Spine Fabric ( < 0.08 ms RTT )',
    kernel: 'Linux 6.12.4 LTS ( io_uring + TCP BBRv3 )',
    repoUrl: 'https://code.example.org/scalebench/harness-v4',
  },
  /**
   * Editorial independence & affiliate disclosure copy.
   * Shown in the site-wide disclosure bar and next to referral links.
   */
  disclosure: {
    banner:
      'Editorial Disclosure: Outbound links marked Sponsored carry an affiliate referral tag. Commissions fund bare-metal test nodes and never alter weights, raw telemetry, or Pareto frontier status.',
    shortNote: 'Referral link — commissions never change lab scores or ranking.',
  },
  /** Markdown links pointing to these domains automatically receive rel="sponsored noopener". */
  affiliateHosts: ['partners.example.org'],
  /** Social & repository profiles. External links open in a new tab. */
  social: [
    { label: 'Harness Repo', href: 'https://code.example.org/scalebench/harness-v4' },
    { label: 'Telemetry Feed', href: 'https://social.example.org/scalebench' },
    { label: 'Parquet Snapshots', href: 'https://data.example.org/scalebench' },
  ],
  /** Top navigation items. */
  nav: [
    { label: 'Leaderboard', href: '/leaderboard/' },
    { label: 'Compare', href: '/compare/' },
    { label: 'Methodology', href: '/methodology/' },
    { label: 'Lab Reports', href: '/reports/' },
    { label: 'Dataset & Sponsor', href: '/advertise/' },
  ],
  /** Header action button. */
  cta: {
    primary: { label: 'Dataset Pro', href: '/advertise/' },
    secondary: { label: 'Compare 2–3', href: '/compare/' },
  },
  /** Footer link columns. */
  footer: {
    blurb:
      'Independent bare-metal latency, cost, durability, and portability telemetry published weekly with 95% bootstrap confidence intervals.',
    columns: [
      {
        title: 'Benchmarks',
        links: [
          { label: 'Live Leaderboard', href: '/leaderboard/' },
          { label: 'Head-to-Head Matrix', href: '/compare/' },
          { label: 'Harness Methodology', href: '/methodology/' },
          { label: 'Harness Source Code', href: 'https://code.example.org/scalebench/harness-v4' },
        ],
      },
      {
        title: 'Research & Lab',
        links: [
          { label: 'Lab Reports', href: '/reports/' },
          { label: 'Reports RSS Feed', href: '/reports/rss.xml' },
          { label: 'About the Lab', href: '/about/' },
          { label: 'Request Re-Test', href: '/contact/?topic=retest' },
        ],
      },
      {
        title: 'Data & Commercial',
        links: [
          { label: 'Raw Dataset Pro (CSV)', href: '/advertise/' },
          { label: 'Sponsored Audit Slots', href: '/advertise/#placements' },
          { label: 'Contact Lab Desk', href: '/contact/' },
        ],
      },
      {
        title: 'Legal & Policies',
        links: [
          { label: 'Privacy Policy', href: '/privacy/' },
          { label: 'Terms & Affiliate Rules', href: '/terms/' },
          { label: 'Refund Policy', href: '/refund/' },
        ],
      },
    ],
  },
  /**
   * Payment & subscription checkout links.
   * Keys must match the `id` field of a plan in `src/content/plans/*.json`.
   * Leave a link empty to route visitors cleanly to `/contact/?plan=<id>&billing=<cycle>`.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    links: {
      'dataset-pro': { monthly: '', annual: '' },
      'priority-retest': { monthly: '', annual: '' },
      'featured-slot': { monthly: '', annual: '' },
    } as Record<string, { monthly: string; annual: string }>,
  },
  /** Contact form endpoint (any HTML POST form handler). Empty = mailto fallback. */
  formEndpoint: '',
  /**
   * Google AdSense integration.
   * Leave `adsenseClient` empty and zero ad scripts or ad containers are output.
   * Fill it (e.g. 'ca-pub-0000000000000000') to load AdSense, render <AdSlot>, and build /ads.txt.
   */
  ads: {
    adsenseClient: '',
    slots: {
      report: '',
      leaderboard: '',
    } as Record<string, string>,
  },
} as const;

export type Site = typeof site;

/** True while `site.url` still uses the example.com placeholder domain. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
