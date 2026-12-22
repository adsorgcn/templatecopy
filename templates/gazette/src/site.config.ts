export type DeskId = 'maritime' | 'energy' | 'silicon' | 'policy';

export interface IndexTapeItem {
  ticker: string;
  label: string;
  value: string;
  change: string;
  direction: 'up' | 'down' | 'flat';
}

export interface DeskMeta {
  id: DeskId;
  code: string;
  label: string;
  shortLabel: string;
  leadBenchmark: string;
  filingSchedule: string;
  editor: string;
  editorRole: string;
  description: string;
  chartPlate: 'freight-curve' | 'wafer-ledger' | 'hvdc-load' | 'strait-density';
}

export const site = {
  name: 'Morningwire',
  tagline: 'Shipping, energy, chips and policy — filed before markets open',
  description:
    'Morningwire is an independent daily broadsheet and 06:00 UTC supply-chain dispatch covering container freight, HVDC power grids, 300mm wafer foundries, and cross-border trade policy.',
  // Keep https://example.com during staging so robots.txt and meta robots stay noindex.
  // Replace with your live origin (no trailing slash) when ready for search indexing.
  url: 'https://example.com',
  lang: 'en',
  email: 'desk@morningwire.example.org',
  emails: {
    tips: 'wiretips@morningwire.example.org',
    subscriptions: 'circulation@morningwire.example.org',
    advertising: 'sponsors@morningwire.example.org',
    legal: 'legal@morningwire.example.org',
  },
  company: {
    legalName: 'Morningwire Dispatch Press Ltd.',
    address: '44 Wharfside Ledger House, Suite 600, Northhaven Harbor District, NH 04108',
    founded: 2021,
    issn: 'ISSN 2994-0418',
    filingCutoff: '06:00 UTC · Monday–Saturday',
  },
  edition: {
    issueLabel: 'ISSUE NO. 418 · 06:00 UTC',
    volume: 'VOL. VI · EUROPEAN & ATLANTIC OPENING',
    dateline: 'NORTHHAVEN · REYKJAVIK · ROTTERDAM SOUTH',
    updatedUtc: '2026-04-18 06:00 UTC',
  },
  announcement: {
    text: '06:00 UTC EDITION 418 FILED — Northsea container reroute surcharges & Q3 300mm wafer allocation ledger now live',
    href: '/briefings/',
  },
  indices: [
    {
      ticker: 'NCFI',
      label: 'Northsea Container Index',
      value: '$3,420/FEU',
      change: '+4.8%',
      direction: 'up',
    },
    {
      ticker: 'BHVD',
      label: 'Baltic HVDC Day-Ahead',
      value: '€61.40/MWh',
      change: '-2.1%',
      direction: 'down',
    },
    {
      ticker: 'HWF3',
      label: 'Helios 300mm Wafer Index',
      value: '118.6 pts',
      change: '+1.4%',
      direction: 'up',
    },
    {
      ticker: 'SSTR',
      label: 'Sunda Tanker Transit',
      value: '84 vsl/d',
      change: '+6.3%',
      direction: 'up',
    },
    {
      ticker: 'CBAM-X',
      label: 'Meridian Carbon Clearing',
      value: '€74.80/t',
      change: '+0.9%',
      direction: 'up',
    },
    {
      ticker: 'KSIC',
      label: 'Kestrel SiC Substrate Spot',
      value: '$790/wf',
      change: '-3.6%',
      direction: 'down',
    },
  ] satisfies IndexTapeItem[],
  desks: [
    {
      id: 'maritime',
      code: 'DESK 01',
      label: 'Maritime & Freight',
      shortLabel: 'Maritime',
      leadBenchmark: 'Northsea Container Index (NCFI)',
      filingSchedule: 'Daily 05:30 UTC harbor & strait ledger',
      editor: 'Nadia Vermeer',
      editorRole: 'Managing Editor, Maritime & Freight',
      description:
        'Deep-sea box freight rates, Ro-Ro berth rationing, strait transit queues, bunker fuel spreads, and port demurrage filings.',
      chartPlate: 'freight-curve',
    },
    {
      id: 'energy',
      code: 'DESK 02',
      label: 'Grid & Energy',
      shortLabel: 'Grid & Energy',
      leadBenchmark: 'Baltic HVDC Day-Ahead (BHVD)',
      filingSchedule: 'Daily 05:40 UTC interconnector dispatch',
      editor: 'Henrik Solberg',
      editorRole: 'Senior Grid & Interconnector Editor',
      description:
        'Cross-border HVDC subsea cable flows, wind-trough reserve auctions, green ammonia bunkering offtake, and transformer lead times.',
      chartPlate: 'hvdc-load',
    },
    {
      id: 'silicon',
      code: 'DESK 03',
      label: 'Silicon & Foundry',
      shortLabel: 'Silicon',
      leadBenchmark: 'Helios 300mm Wafer Index (HWF3)',
      filingSchedule: 'Daily 05:45 UTC fab capacity ledger',
      editor: 'Kaito Renard',
      editorRole: 'Foundry & Substrate Bureau Chief',
      description:
        '300mm logic wafer starts, SiC boules and furnace yields, specialty packaging substrates, and lithography tool delivery queues.',
      chartPlate: 'wafer-ledger',
    },
    {
      id: 'policy',
      code: 'DESK 04',
      label: 'Trade Policy',
      shortLabel: 'Trade Policy',
      leadBenchmark: 'Meridian Carbon Clearing (CBAM-X)',
      filingSchedule: 'Daily 05:55 UTC customs & tariff docket',
      editor: 'Clara Vance',
      editorRole: 'Chief Customs & Trade Counsel Editor',
      description:
        'Carbon border adjustment annexes, dual-use export licensing, critical mineral escrow rules, and subsea cable landing charters.',
      chartPlate: 'strait-density',
    },
  ] satisfies DeskMeta[],
  editors: [
    {
      name: 'Julian Thorne',
      role: 'Editor-in-Chief',
      bureau: 'Northhaven Central Desk',
      beat: 'Morning Briefing Sign-Off & Standards',
    },
    {
      name: 'Nadia Vermeer',
      role: 'Managing Editor, Maritime & Freight',
      bureau: 'Northsea Wharf Bureau',
      beat: 'Box Rates, Strait Transits & Demurrage',
    },
    {
      name: 'Henrik Solberg',
      role: 'Senior Grid & Interconnector Editor',
      bureau: 'Nordic-Baltic Cable Desk',
      beat: 'HVDC Flows, Balancing Markets & Ammonia',
    },
    {
      name: 'Kaito Renard',
      role: 'Foundry & Substrate Bureau Chief',
      bureau: '300mm Supply Chain Desk',
      beat: 'Wafer Allocation, SiC Yields & Packaging',
    },
    {
      name: 'Clara Vance',
      role: 'Chief Customs & Trade Counsel Editor',
      bureau: 'Meridian Tariff Bureau',
      beat: 'Carbon Border Annexes & Export Controls',
    },
  ],
  nav: [
    { label: 'Front Page', href: '/' },
    { label: 'Desks', href: '/desks/' },
    { label: '06:00 Briefings', href: '/briefings/' },
    { label: 'Subscribe', href: '/subscribe/' },
    { label: 'Advertise', href: '/advertise/' },
    { label: 'About', href: '/about/' },
  ],
  cta: {
    primary: { label: 'Subscribe · Pro Desk', href: '/subscribe/' },
    secondary: { label: 'Read 06:00 Briefing', href: '/briefings/' },
  },
  social: [
    { label: 'RSS Wire', href: '/stories/rss.xml', internal: true },
    { label: 'Terminal Status', href: 'https://status.example.org/morningwire', internal: false },
    { label: 'Data API Spec', href: 'https://terminal-feed.example.org/morningwire-schema', internal: false },
  ],
  footer: {
    blurb:
      'Filed six mornings a week at 06:00 UTC from primary port authorities, HVDC grid operators, wafer fab registries, and customs gazettes. Zero anonymous rumour, zero sponsored editorial.',
    columns: [
      {
        title: 'Sector Desks',
        links: [
          { label: 'All Desks Directory', href: '/desks/' },
          { label: 'Maritime & Freight', href: '/desks/maritime/' },
          { label: 'Grid & Energy', href: '/desks/energy/' },
          { label: 'Silicon & Foundry', href: '/desks/silicon/' },
          { label: 'Trade Policy', href: '/desks/policy/' },
        ],
      },
      {
        title: 'Editions & Feeds',
        links: [
          { label: '06:00 UTC Briefings', href: '/briefings/' },
          { label: 'RSS Dispatch Feed', href: '/stories/rss.xml' },
          { label: 'Subscribe & Team Seats', href: '/subscribe/' },
          { label: 'Sponsor Media Kit', href: '/advertise/' },
        ],
      },
      {
        title: 'Masthead & Governance',
        links: [
          { label: 'Editorial Charter', href: '/about/' },
          { label: 'Newsroom & Tips Desk', href: '/contact/' },
          { label: 'Privacy Policy', href: '/privacy/' },
          { label: 'Terms & Non-Advisory Notice', href: '/terms/' },
          { label: 'Cancellation & Refund Policy', href: '/refund/' },
        ],
      },
    ],
  },
  payments: {
    currency: 'USD',
    symbol: '$',
    // Paste Stripe Payment Links, Lemon Squeezy, or Paddle checkout URLs here.
    // Leave empty ('') to route subscription buttons gracefully to /contact/?plan=<id>.
    links: {
      'free-wire': '',
      'pro-desk': '',
      'team-10': '',
    } as Record<string, string>,
  },
  // Paste a Formspree / Basin / Worker form POST URL to collect briefings & tips directly.
  // When empty (''), forms compose a structured email via the reader's mail client.
  formEndpoint: '',
  // External domains listed here automatically receive rel="sponsored nofollow noopener" in Markdown articles.
  affiliateHosts: ['sponsor-data.example.org'] as string[],
  ads: {
    // Set e.g. 'ca-pub-0000000000000000' to enable AdSense slots and emit /ads.txt.
    // Leave empty ('') for zero third-party ad scripts across the entire build.
    adsenseClient: '',
    slots: {
      frontpage: '',
      story: '',
    },
  },
};

export function interpolateLegal(raw: string): string {
  return raw
    .replaceAll('{{site.name}}', site.name)
    .replaceAll('{{site.email}}', site.email)
    .replaceAll('{{site.url}}', site.url)
    .replaceAll('{{company.legalName}}', site.company.legalName)
    .replaceAll('{{company.address}}', site.company.address);
}

export function formatExternalLinks(html: string): string {
  const affiliateSet = new Set(site.affiliateHosts.map((h) => h.toLowerCase()));
  const siteOrigin = site.url.replace(/\/$/, '');

  return html.replace(/<a\b([^>]*?)>/gi, (full, attrs: string) => {
    const hrefMatch = attrs.match(/\shref=(?:"([^"]*)"|'([^']*)')/i);
    if (!hrefMatch) return full;
    const href = hrefMatch[1] ?? hrefMatch[2] ?? '';
    if (!/^https?:\/\//i.test(href) || (siteOrigin && href.startsWith(siteOrigin))) {
      return full;
    }

    let host = '';
    try {
      host = new URL(href).hostname.toLowerCase();
    } catch {}

    const relVal = affiliateSet.has(host) ? 'sponsored nofollow noopener' : 'noopener';
    const cleaned = attrs
      .replace(/\starget=(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
      .replace(/\srel=(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');

    return `<a${cleaned} target="_blank" rel="${relVal}">`;
  });
}
