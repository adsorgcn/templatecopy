export const site = {
  name: "Watchtower Ops",
  tagline: "Live revenue cohorts, incident queues and client-ready back-office portals",
  description: "Dark control-room operations dashboard, public revenue metrics portal and incident command console with cohort retention simulation, severity queue filtering and CSV export.",
  url: 'https://example.com',
  lang: 'en',
  email: "ops@example.com",
  company: {
    legalName: "Watchtower Telemetry Systems Inc.",
    address: "410 Elliott Ave W, Suite 500, Seattle, WA 98119, United States",
    founded: 2022,
  },
  announcement: {
    text: "v3.4 Telemetry Schema: Sub-minute webhook reconciliation & instant CSV ledger snapshots",
    href: '/queues/',
  },
  nav: [
    { label: "Runbooks & Streams", href: '/queues/' },
    { label: 'NRR Matrix', href: '/#matrix-console' },
    { label: 'Plans', href: '/plans/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ],
  social: [
    { label: 'Updates', href: 'https://social.example.org/cockpit' },
    { label: 'Status', href: 'https://status.example.org/cockpit' },
  ],
  footer: {
    blurb: "Dark control-room operations dashboard, public revenue metrics portal and incident command console with cohort retention simulation, severity queue filtering and CSV export.",
    columns: [
      {
        title: 'Explore',
        links: [
          { label: 'Home', href: '/' },
          { label: "Runbooks & Streams", href: '/queues/' },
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
      openmetrics: '',
      opsdesk: '',
      whitelabel: ''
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
