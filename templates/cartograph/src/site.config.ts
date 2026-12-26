export const site = {
  name: "VeldMap Atlas",
  tagline: "Living system topology maps, ADR decision graphs and outage blast-radius audits",
  description: "Interactive knowledge graph, Architecture Decision Record (ADR) atlas and system topology portal with SVG swimlane blast-radius simulation and zero-cloud offline builds.",
  url: 'https://example.com',
  lang: 'en',
  email: "atlas@example.com",
  company: {
    legalName: "VeldMap Architecture Systems Corp.",
    address: "804 Congress Ave, Floor 6, Austin, TX 78701, United States",
    founded: 2022,
  },
  announcement: {
    text: "Atlas Schema v1.8: Deterministic Git-diff topology snapshots & zero-network static HTML exports",
    href: '/nodes/',
  },
  nav: [
    { label: "Topology & ADRs", href: '/nodes/' },
    { label: 'Interactive Tool', href: '/#interactive-tool' },
    { label: 'Plans', href: '/plans/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ],
  social: [
    { label: 'Updates', href: 'https://social.example.org/cartograph' },
    { label: 'Status', href: 'https://status.example.org/cartograph' },
  ],
  footer: {
    blurb: "Interactive knowledge graph, Architecture Decision Record (ADR) atlas and system topology portal with SVG swimlane blast-radius simulation and zero-cloud offline builds.",
    columns: [
      {
        title: 'Explore',
        links: [
          { label: 'Home', href: '/' },
          { label: "Topology & ADRs", href: '/nodes/' },
          { label: 'Plans & Pricing', href: '/plans/' },
        ],
      },
      {
        title: 'Organization',
        links: [
          { label: 'About Us', href: '/about/' },
          { label: 'Contact', href: '/contact/' },
          { label: 'AI Index (llms.txt)', href: '/llms.txt' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy Policy', href: '/privacy/' }, { label: 'Terms of Service', href: '/terms/' }, { label: 'Refund Policy', href: '/refund/' }
        ],
      },
    ],
  },
  payments: {
    currency: 'USD',
    links: {
      openatlas: '',
      teamatlas: '',
      auditretainer: ''
    } as Record<string, string>,
  },
  formEndpoint: '',
  ads: {
    adsenseClient: '',
    slots: {
      home: '',
    } as Record<string, string>,
  },
} as const;

export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
