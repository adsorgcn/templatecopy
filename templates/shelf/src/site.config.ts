// ─────────────────────────────────────────────────────────────────────────────
// Everything that makes this shop yours lives in this one file.
// Change the values, run `npm run build`, and every page picks them up.
// Products, journal posts, help articles and policy pages are in src/content/.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  // Shop name as shown in the header, titles and policies.
  name: 'Fettlework',
  // Registered business name, used in legal pages and structured data.
  legalName: 'Fettlework Studio',
  // One line under the name in search results and the footer.
  tagline: 'Stoneware, fired forty at a time.',
  // Default meta description (150–160 characters works best).
  description:
    'Handmade stoneware bowls, mugs, jugs and vases from a two-wheel pottery studio. Thrown, dipped and fired in small numbered batches and shipped worldwide.',

  // Your real address once you have a domain. While it is still example.com
  // every page says noindex and robots.txt blocks crawlers.
  url: 'https://example.com',
  lang: 'en',
  locale: 'en-US',
  currency: 'USD',

  email: 'studio@example.com',
  // Shown on the contact page and in the footer. Leave empty to hide.
  address: 'The Old Tannery, Mill Lane, Northfold',
  studioHours: 'Studio shop open Saturdays, 10 am – 4 pm',

  // Social profiles. Use full URLs; they open in a new tab.
  social: [
    { label: 'Photo diary', url: 'https://social.example.org/fettlework' },
    { label: 'Wheel videos', url: 'https://video.example.net/fettlework' },
    { label: 'Mood boards', url: 'https://boards.example.org/fettlework' },
  ],

  // Main menu.
  nav: [
    { label: 'Shop', href: '/shop/' },
    { label: 'Glazes', href: '/glazes/' },
    { label: 'Journal', href: '/journal/' },
    { label: 'About', href: '/about/' },
    { label: 'Help', href: '/help/' },
  ],

  // Footer link columns.
  footer: [
    {
      title: 'Shop',
      links: [
        { label: 'Everything', href: '/shop/' },
        { label: 'Tableware', href: '/shop/tableware/' },
        { label: 'Drinkware', href: '/shop/drinkware/' },
        { label: 'Serving', href: '/shop/serving/' },
        { label: 'Vessels', href: '/shop/vessels/' },
      ],
    },
    {
      title: 'Help',
      links: [
        { label: 'Help center', href: '/help/' },
        { label: 'Shipping', href: '/help/shipping-and-delivery/' },
        { label: 'Returns', href: '/help/returns-and-breakages/' },
        { label: 'Care', href: '/help/caring-for-stoneware/' },
        { label: 'Contact', href: '/contact/' },
      ],
    },
    {
      title: 'Studio',
      links: [
        { label: 'About', href: '/about/' },
        { label: 'Glaze library', href: '/glazes/' },
        { label: 'Journal', href: '/journal/' },
        { label: 'Journal feed', href: '/journal/rss.xml' },
      ],
    },
    {
      title: 'Policies',
      links: [
        { label: 'Shipping policy', href: '/shipping/' },
        { label: 'Refund policy', href: '/refund/' },
        { label: 'Terms', href: '/terms/' },
        { label: 'Privacy', href: '/privacy/' },
      ],
    },
  ],

  // Thin bar above the header. Set text to '' to hide it.
  announcement: {
    text: 'Firing No. 32 opens 14 January · Free shipping on orders over $120',
    href: '/journal/a-firing-hour-by-hour/',
  },

  // The current batch. Shown in the hero, on product kiln cards and in the footer.
  // Products can override `firing` in their own file.
  firing: {
    number: 31,
    out: '2026-12-02',
    pieces: 40,
    next: '2027-01-14',
    cone: '6',
    peak: '1240 °C',
  },

  // Shipping shown in the cart and checkout. Prices are in `currency`.
  shipping: {
    freeOver: 120,
    dispatch: 'Packed and sent within 2 working days',
    returnsDays: 30,
    rates: [
      { id: 'standard', label: 'Standard', detail: '3–6 working days, tracked', price: 9 },
      { id: 'express', label: 'Express', detail: '1–2 working days, tracked', price: 22 },
    ],
  },

  // ── Money ────────────────────────────────────────────────────────────────
  // Your hosted payment page or payment link. The checkout button sends the
  // shopper here. A product can also have its own `buyUrl` in its file.
  checkoutUrl: 'https://pay.example.net/fettlework',
  // Form handler URL for the contact form. Empty = the form opens an email.
  formEndpoint: '',
  // Form handler URL for the newsletter. Empty = the form opens an email.
  newsletterEndpoint: '',
  // Display ads. Leave adsenseClient empty and no ad code is printed at all.
  // Example value: 'ca-pub-0000000000000000'. Filling it also creates /ads.txt.
  adsenseClient: '',
  adSlots: {
    journal: '',
  },
  // Links to these hosts inside Markdown get rel="sponsored nofollow".
  affiliateHosts: ['shop.example.org'],

  // Default share image (1200×630) in /public. Rebuild it with `npm run og`.
  ogImage: '/og.png',
  themeColor: '#F2ECE3',
};

export type Site = typeof site;

// True once you replace example.com with your own domain.
export const isLive = !/(^|\.)example\.com$/i.test(new URL(site.url).hostname);
