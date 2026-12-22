export interface NavItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: NavItem[];
}

export const site = {
  name: 'Clockwork Harbor',
  tagline: 'A hand-drawn mystery aboard a tidal lock station. Out this autumn',
  description:
    'Investigate a vanished hydrographer aboard Tidal Lock Station No. 4. Shift the harbor between 1.1m low-tide day watch and 5.8m spring-tide lantern night in an original clockwork mystery by Saltglass Interactive.',
  // While url remains https://example.com, BaseLayout emits noindex and /robots.txt disallows crawling.
  url: 'https://example.com',
  lang: 'en',
  email: 'harbormaster@example.org',
  emails: {
    press: 'press@example.org',
    support: 'quartermaster@example.org',
    legal: 'legal@example.org',
  },
  studio: {
    legalName: 'Saltglass Interactive Ltd.',
    shortName: 'Saltglass Interactive',
    founded: 2022,
    address: 'Pier 7 Instrument Loft, 412 Tideline Quay, Northport, OR 97209',
    teamSize: '4-person narrative & mechanical systems studio',
    releaseWindow: 'Autumn 2027',
    genre: 'Tidal Mystery / Clockwork Investigation',
    playtime: '9–12 Hours (3 Acts · 6 Station Shifts)',
    platforms: [
      'Desktop (Windows / macOS / Linux)',
      'Handheld Linux Deck (Verified 60 FPS)',
      'DRM-Free Direct Archive',
    ],
  },
  harborTelemetry: {
    stationCode: 'STATION NO. 4 // ESTUARY LOCK',
    buildVersion: 'BUILD 0.9.4 · GOLD MASTER CANDIDATE',
    lowTideDatum: '1.1m DATUM (DAY SHIFT)',
    highTideDatum: '5.8m SPRING (LANTERN NIGHT)',
  },
  announcement: {
    text: 'AUTUMN LAUNCH // Direct DRM-Free Digital Editions & Clothbound Lockkeeper Collector Boxes Open for Reservation',
    href: '/editions/',
  },
  nav: [
    { label: 'World', href: '/world/' },
    { label: 'Editions', href: '/editions/' },
    { label: 'Devlog', href: '/devlog/' },
    { label: 'Press Kit', href: '/press/' },
    { label: 'FAQ', href: '/faq/' },
    { label: 'Studio', href: '/about/' },
  ] satisfies NavItem[],
  cta: {
    primary: { label: 'Reserve Edition', href: '/editions/' },
    secondary: { label: 'Inspect Field Guide', href: '/world/' },
    press: { label: 'Request Review Key', href: '/contact/?topic=review-key' },
  },
  wishlistUrl: '',
  payments: {
    currency: 'USD',
    symbol: '$',
    // Leave empty to route edition buttons to /contact/?edition=<id>; paste checkout URLs when live.
    links: {
      'standard-digital': '',
      'soundtrack-bundle': '',
      'collector-box': '',
    } as Record<string, string>,
  },
  // Optional POST endpoint for contact / review key inquiry form; falls back to mailto when empty.
  formEndpoint: '',
  social: [
    { label: 'Chronicle Feed', href: 'https://chronicle.example.org/saltglass' },
    { label: 'Engineering Dispatches', href: 'https://dispatches.example.org/clockwork-harbor' },
    { label: 'Direct Archive', href: 'https://archive.example.org/clockwork-harbor' },
  ] satisfies NavItem[],
  footer: {
    blurb:
      'Clockwork Harbor is an original hand-drawn tidal investigation game crafted by Saltglass Interactive Ltd. Zero telemetry, DRM-free direct builds, and physical collector editions.',
    columns: [
      {
        heading: 'Station & World',
        links: [
          { label: 'World Field-Guide', href: '/world/' },
          { label: 'Editions & Collector Box', href: '/editions/' },
          { label: 'System Requirements', href: '/editions/#system-requirements' },
          { label: 'Frequently Asked Questions', href: '/faq/' },
        ],
      },
      {
        heading: 'Dispatches & Press',
        links: [
          { label: 'Engineering Devlog', href: '/devlog/' },
          { label: 'Devlog RSS Feed', href: '/devlog/rss.xml' },
          { label: 'Journalist Press Kit', href: '/press/' },
          { label: 'Request Review Key', href: '/contact/?topic=review-key' },
        ],
      },
      {
        heading: 'Saltglass Studio',
        links: [
          { label: 'About Saltglass Interactive', href: '/about/' },
          { label: 'Contact & Dispatch Desk', href: '/contact/' },
          { label: 'Streaming & Video Policy', href: '/press/#streaming-policy' },
        ],
      },
      {
        heading: 'Legal & Policies',
        links: [
          { label: 'Privacy Policy', href: '/privacy/' },
          { label: 'Terms of Service', href: '/terms/' },
          { label: 'Refund & Collector Shipping', href: '/refund/' },
        ],
      },
    ] satisfies FooterColumn[],
  },
  affiliateHosts: ['hardware-partner.example.org'],
  ads: {
    // Google AdSense publisher ID (e.g. "ca-pub-0000000000000000"). Empty = zero ad scripts & no /ads.txt.
    adsenseClient: '',
    slots: {
      devlog: '',
    },
  },
};

export type SiteConfig = typeof site;

export function isPlaceholderUrl(url: string = site.url): boolean {
  return /^https?:\/\/example\.(com|org|net)(\/|$)/i.test(url.trim());
}
