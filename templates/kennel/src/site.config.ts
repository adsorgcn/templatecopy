export const site = {
  name: "Briarhound Provisions",
  tagline: "Gently cooked whole-prey pantry rations and brass-riveted trail gear",
  description: "Specialty dog and cat nutrition storefront and grooming studio with AAFCO-balanced whole-food pouches, breed portion calibration and solid-brass harnesses.",
  url: 'https://example.com',
  lang: 'en',
  email: "pantry@example.com",
  company: {
    legalName: "Briarhound Pet Provisions Inc.",
    address: "64 Pinecrest Mill Road, Burlington, VT 05401, United States",
    founded: 2022,
  },
  announcement: {
    text: "Autumn Venison & Pumpkin pouches back in pantry \u00b7 Grooming bath bays open Tue-Sun",
    href: '/provisions/',
  },
  nav: [
    { label: "Provisions", href: '/provisions/' },
    { label: 'Interactive Tool', href: '/#interactive-tool' },
    { label: 'Plans', href: '/plans/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ],
  social: [
    { label: 'Updates', href: 'https://social.example.org/kennel' },
    { label: 'Status', href: 'https://status.example.org/kennel' },
  ],
  footer: {
    blurb: "Specialty dog and cat nutrition storefront and grooming studio with AAFCO-balanced whole-food pouches, breed portion calibration and solid-brass harnesses.",
    columns: [
      {
        title: 'Explore',
        links: [
          { label: 'Home', href: '/' },
          { label: "Provisions", href: '/provisions/' },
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
      pantrybox: '',
      topper: '',
      bathclub: ''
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
