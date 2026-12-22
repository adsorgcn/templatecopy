/**
 * site.config.ts — every site-level setting lives in this one file.
 *
 * Edit the product name, live domain, contact addresses, install commands,
 * commercial license checkout links, sponsorship URL and optional ad client,
 * then run `npm run og && npm run build`.
 *
 * While `url` remains https://example.com, every page outputs noindex and
 * robots.txt blocks crawlers. Switch `url` to your production domain to enable indexing.
 */

export const site = {
  /** Tool / project name shown in the header, titles, CLI prompt and legal pages. */
  name: 'Anvil',
  /** CLI binary name shown in shell snippets and telemetry headers. */
  binary: 'anvil',
  /** Short positioning line used on the home title and generated OG share card. */
  tagline: 'Pack, sign and ship static sites in forty milliseconds',
  /** Default meta description (120–160 characters). */
  description:
    'Anvil is a zero-dependency single-binary asset bundler, link verifier and sandboxed plugin runtime built for deterministic static sites and fast CI pipelines.',
  /** Current latest release label and binary footprint shown in badges. */
  latestVersion: '2.8.0',
  binarySize: '3.4 MB',
  coreLicense: 'MIT',
  /** Live production URL without trailing slash. */
  url: 'https://example.com',
  /** Primary site language (<html lang>). */
  lang: 'en',
  /** Primary contact address for legal notices and mailto form fallback. */
  email: 'hello@example.com',
  /** Dedicated inbox addresses on /contact/. Leave empty to omit a channel. */
  emails: {
    sales: 'sales@example.com',
    support: 'support@example.com',
    security: 'security@example.com',
  },
  /** Legal entity shown in the footer, EULA summary and policy pages. */
  company: {
    legalName: 'Anvil Tooling Ltd.',
    address: '14 Foundry Row, Unit 3, Bristol BS1 4TR, United Kingdom',
    founded: 2023,
  },
  /** Public source repository link (opens in a new tab). */
  repoUrl: 'https://code.example.org/anvil/anvil',
  /**
   * Optional external patronage / sponsorship URL.
   * Leave empty to route sponsorship buttons to /contact/?topic=sponsorship.
   */
  sponsorUrl: '',

  /**
   * Install channels powering the hero switcher and synced quickstart snippets.
   * Every page element with `data-install-sync` updates live when the visitor switches channels.
   */
  installChannels: [
    {
      id: 'sh',
      label: 'sh script',
      command: 'curl -fsSL https://get.example.org/anvil | sh',
      runCommand: 'anvil build --minify --verify',
      note: 'Verifies Ed25519 release signature before placing static binary in ~/.local/bin',
    },
    {
      id: 'npx',
      label: 'npx runner',
      command: 'npx anvil-cli@latest ship --verify',
      runCommand: 'npx anvil-cli@latest build --minify --verify',
      note: 'Downloads only the platform-matched native binary; zero transitive packages',
    },
    {
      id: 'pkg',
      label: 'pkg manager',
      command: 'pkg install anvil-cli',
      runCommand: 'anvil build --minify --verify',
      note: 'Prebuilt static packages for x86_64 and arm64 workstation repositories',
    },
    {
      id: 'container',
      label: 'container',
      command: 'oci run --rm -v "$PWD:/work" registry.example.org/anvil/cli:2.8.0 ship',
      runCommand: 'oci run --rm -v "$PWD:/work" registry.example.org/anvil/cli:2.8.0 build --minify',
      note: '3.6 MB scratch container pinned by SHA-256 digest for air-gapped CI runners',
    },
    {
      id: 'tarball',
      label: 'tarball',
      command: 'curl -fsSLO https://dl.example.org/anvil/v2.8.0/anvil-linux-x64.tar.gz',
      runCommand: './anvil build --minify --verify',
      note: 'Reproducible static musl archive with detached checksum manifest',
    },
  ],

  /** Community and project links (external URLs open in a new tab). */
  social: [
    { label: 'Source Repo', href: 'https://code.example.org/anvil/anvil' },
    { label: 'Discussions', href: 'https://discuss.example.org/anvil' },
    { label: 'Fediverse', href: 'https://social.example.org/@anvil' },
    { label: 'Status', href: 'https://status.example.org/anvil' },
  ],

  /** Top navigation bar. */
  nav: [
    { label: 'Quickstart', href: '/quickstart/' },
    { label: 'Plugins', href: '/plugins/' },
    { label: 'Pricing', href: '/pricing/' },
    { label: 'Releases', href: '/releases/' },
    { label: 'Notes', href: '/blog/' },
  ],

  /** Header and closing CTA buttons. */
  cta: {
    primary: { label: 'Buy Pro key', href: '/pricing/' },
    secondary: { label: 'v2.8.0 binaries', href: '/releases/' },
    sales: { label: 'Enterprise SLA', href: '/contact/?plan=enterprise' },
  },

  /** Thin telemetry bar above the header. Set `text` to '' to hide it. */
  announcement: {
    text: 'RELEASE v2.8.0 // Parallel AVIF encoder & 40.8 ms cold seal — inspect checksums',
    href: '/releases/v2-8-0/',
  },

  /** Footer columns. */
  footer: {
    blurb:
      'Single-binary static asset bundler, zero-allocation link verifier and WASI plugin sandbox. MIT core, sustained by commercial license keys.',
    columns: [
      {
        title: 'Tooling',
        links: [
          { label: 'Quickstart & flags', href: '/quickstart/' },
          { label: 'Plugin directory', href: '/plugins/' },
          { label: 'Binary releases', href: '/releases/' },
          { label: 'Releases RSS', href: '/releases/rss.xml' },
        ],
      },
      {
        title: 'Licensing',
        links: [
          { label: 'Open-Core & Pro keys', href: '/pricing/' },
          { label: 'Compare editions', href: '/pricing/#compare' },
          { label: 'Enterprise SLA', href: '/contact/?plan=enterprise' },
          { label: 'Sponsor development', href: '/contact/?topic=sponsorship' },
        ],
      },
      {
        title: 'Project',
        links: [
          { label: 'About Anvil', href: '/about/' },
          { label: 'Engineering notes', href: '/blog/' },
          { label: 'Notes RSS', href: '/blog/rss.xml' },
          { label: 'Contact & security', href: '/contact/' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy policy', href: '/privacy/' },
          { label: 'Terms & EULA', href: '/terms/' },
          { label: 'Refund policy', href: '/refund/' },
        ],
      },
    ],
  },

  /**
   * Commercial license & sponsorship checkout links.
   * Keys match `id` in src/content/plans/*.json.
   * Empty strings fall back to /quickstart/ (for free core) or /contact/?plan=<id>.
   */
  payments: {
    currency: 'USD',
    symbol: '$',
    links: {
      core: { once: '', annual: '' },
      pro: { once: '', annual: '' },
      team: { once: '', annual: '' },
      enterprise: { once: '', annual: '' },
    } as Record<string, { once: string; annual: string }>,
  },

  /** Form backend URL for /contact/. Empty = opens visitor's mail client via mailto:. */
  formEndpoint: '',

  /** Domains automatically tagged with rel="sponsored nofollow noopener" inside Markdown. */
  affiliateHosts: [] as string[],

  /**
   * Optional AdSense monetization on engineering notes (/blog/*).
   * Leave adsenseClient empty and zero ad scripts, slots or /ads.txt are emitted.
   */
  ads: {
    adsenseClient: '',
    slots: {
      article: '',
    } as Record<string, string>,
  },
} as const;

export type Site = typeof site;

/** True while `site.url` is still the example.com placeholder. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
