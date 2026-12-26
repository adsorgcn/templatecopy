export const site = {
  name: "Linden & Mortar",
  tagline: "Pharmacist-compounded remedies and batch-tested daily botanicals",
  description: "Licensed compounding pharmacy and over-the-counter botanical dispensary with batch potency certificates, regimen spacing checks and insulated refill delivery.",
  url: 'https://example.com',
  lang: 'en',
  email: "dispensary@example.com",
  company: {
    legalName: "Linden & Mortar Dispensary LLC",
    address: "148 Wharfside Row, Suite 2B, Portland, ME 04101, United States",
    founded: 2022,
  },
  announcement: {
    text: "Winter Batch #408 potency certificates published \u00b7 Insulated two-day refill packs",
    href: '/remedies/',
  },
  nav: [
    { label: "Formulations", href: '/remedies/' },
    { label: 'Interactive Tool', href: '/#interactive-tool' },
    { label: 'Plans', href: '/plans/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ],
  social: [
    { label: 'Updates', href: 'https://social.example.org/apothecary' },
    { label: 'Status', href: 'https://status.example.org/apothecary' },
  ],
  footer: {
    blurb: "Licensed compounding pharmacy and over-the-counter botanical dispensary with batch potency certificates, regimen spacing checks and insulated refill delivery.",
    columns: [
      {
        title: 'Explore',
        links: [
          { label: 'Home', href: '/' },
          { label: "Formulations", href: '/remedies/' },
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
          { label: 'Privacy Policy', href: '/privacy/' }, { label: 'Terms of Service', href: '/terms/' }, { label: 'Refund Policy', href: '/refund/' }, { label: 'Shipping Policy', href: '/shipping/' }
        ],
      },
    ],
  },
  payments: {
    currency: 'USD',
    links: {
      single: '',
      refill30: '',
      consult90: ''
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
