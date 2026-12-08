// ─────────────────────────────────────────────────────────────
//  Everything about YOUR site lives in this one file.
//  Change the values, rebuild, done. Components read from here.
// ─────────────────────────────────────────────────────────────

export const site = {
  // Name shown in the header, titles and footer.
  name: 'Halftick',
  // Small label printed next to the name in the header.
  label: 'Manual',
  // One line under the name; used on the home page and in llms.txt.
  tagline: 'Scheduled HTTP jobs, dispatched on the second.',
  // Default meta description for pages that do not set their own.
  description:
    'The Halftick manual: guides, concepts and the full API reference for scheduling HTTP jobs, retrying failures and watching heartbeats.',
  // Your real domain. While it is still https://example.com every page says
  // noindex and robots.txt blocks crawlers. Change it and both open up.
  url: 'https://example.com',
  lang: 'en',
  // Legal entity named in the terms and privacy pages.
  company: 'Halftick Labs Ltd.',
  // Public contact address. Used by the contact page, legal pages and footer.
  email: 'support@example.com',
  // Version of the manual printed in the header of the home page.
  edition: '2026.12',

  // Main navigation, left to right.
  nav: [
    { label: 'Docs', href: '/docs/' },
    { label: 'API', href: '/api/' },
    { label: 'Changelog', href: '/changelog/' },
    { label: 'Status', href: '/status/' },
  ],

  // Button at the right of the header. Leave href empty to hide it.
  cta: { label: 'Get an API key', href: 'https://app.example.net/signup' },

  // Payment link for the paid plan. Any checkout page works.
  // Leave url empty to hide every "upgrade" button.
  checkout: {
    label: 'Upgrade to Pro',
    url: 'https://pay.example.net/halftick/pro',
    note: 'Pro is $12 a month: 200 jobs, 100,000 runs, one-minute schedules.',
  },

  // Social and community links for the footer.
  social: [
    { label: 'Source', href: 'https://code.example.org/halftick' },
    { label: 'Community', href: 'https://forum.example.org/c/halftick' },
    { label: 'Newsletter', href: 'https://letters.example.net/halftick' },
  ],

  // Footer columns. Internal links start with "/".
  footer: [
    {
      title: 'Manual',
      links: [
        { label: 'Contents', href: '/docs/' },
        { label: 'Quickstart', href: '/docs/start/quickstart/' },
        { label: 'API reference', href: '/api/' },
        { label: 'Index A–Z', href: '/a-z/' },
      ],
    },
    {
      title: 'Product',
      links: [
        { label: 'Changelog', href: '/changelog/' },
        { label: 'Status', href: '/status/' },
        { label: 'About', href: '/about/' },
        { label: 'Contact', href: '/contact/' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy', href: '/privacy/' },
        { label: 'Terms', href: '/terms/' },
      ],
    },
  ],

  // Docs chapters, in order. Each doc's `group` must be one of these ids.
  // The position here becomes the chapter number (1, 2, 3, 4).
  docGroups: [
    { id: 'start', label: 'Start here' },
    { id: 'scheduling', label: 'Scheduling' },
    { id: 'guides', label: 'Guides' },
    { id: 'operations', label: 'Operations' },
  ],

  // API reference. Endpoints are numbered A.1, A.2 … in this group order.
  api: {
    baseUrl: 'https://api.example.com/v1',
    version: '2026-11-01',
    groups: [
      { id: 'jobs', label: 'Jobs' },
      { id: 'runs', label: 'Runs' },
      { id: 'monitors', label: 'Monitors' },
    ],
  },

  // Home page picks.
  home: {
    // Doc or API ids shown as quick-start cards (file path without .md).
    quickstart: ['start/quickstart', 'start/authentication', 'scheduling/schedule-syntax', 'guides/verify-signatures'],
    // API entry whose samples are shown as "first request".
    example: 'create-a-job',
    // Product numbers printed on the home page spec sheet.
    facts: [
      { label: 'Dispatch lag, p99', value: '380 ms' },
      { label: 'Shortest interval', value: '30 s' },
    ],
  },

  // Optional "edit this page" link. Example:
  // 'https://code.example.org/halftick/docs/edit/main/'
  editBaseUrl: '',

  // Contact form. Paste a form service endpoint here; empty = the form
  // opens the visitor's mail app addressed to `email` instead.
  formEndpoint: '',

  // Ads. Paste your AdSense publisher id (ca-pub-…) to switch ads on and
  // publish /ads.txt. Empty = no ad code anywhere.
  adsenseClient: '',
  adSlots: { article: '', rail: '' },

  // Default share image (1200×630) in /public.
  ogImage: '/og.png',
} as const;

export type SiteConfig = typeof site;
