export const site = {
  name: "Northwind Charter Air",
  tagline: "Turboprop corridor charters, published empty-leg seats and cargo bush hops",
  description: "Regional air charter, empty-leg flight booking and commuter aviation portal with great-circle range calculation, cabin payload margins and per-seat empty-leg pricing.",
  url: 'https://example.com',
  lang: 'en',
  email: "dispatch@example.com",
  company: {
    legalName: "Northwind Regional Aviation Inc.",
    address: "4720 Floatplane Basin Rd, Hangar 4, Anchorage, AK 99502, United States",
    founded: 2022,
  },
  announcement: {
    text: "Summer Fjord & Island Timetable open \u00b7 Empty-leg seats released 72h prior at 55% off cabin charter",
    href: '/routes/',
  },
  nav: [
    { label: "Air Corridors", href: '/routes/' },
    { label: 'Interactive Tool', href: '/#interactive-tool' },
    { label: 'Plans', href: '/plans/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ],
  social: [
    { label: 'Updates', href: 'https://social.example.org/airstrip' },
    { label: 'Status', href: 'https://status.example.org/airstrip' },
  ],
  footer: {
    blurb: "Regional air charter, empty-leg flight booking and commuter aviation portal with great-circle range calculation, cabin payload margins and per-seat empty-leg pricing.",
    columns: [
      {
        title: 'Explore',
        links: [
          { label: 'Home', href: '/' },
          { label: "Air Corridors", href: '/routes/' },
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
      emptyleg: '',
      commuter10: '',
      cabin25: ''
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
