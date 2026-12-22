// All institute-wide configuration lives in this single file.
// Edit these fields first, then run `npm run og` to regenerate public/og.png.

export type PaymentItemKey =
  | 'application-dossier'
  | 'executive-summer-studio'
  | 'monograph-print-folio';

export const site = {
  name: 'Helvetia Institute',
  tagline: 'Undergraduate studios, doctoral labs and open technical monographs',
  description:
    'Helvetia Institute of Computation & Spatial Systems is an independent European polytechnic department offering B.Sc. and M.Sc. studio degrees, doctoral fellowships, and open-access technical monographs.',
  // While url remains https://example.com, the entire site emits noindex and robots.txt Disallow: /.
  // Replace with your live production origin (no trailing slash) when ready to publish.
  url: 'https://example.com',
  lang: 'en',

  email: 'registrar@example.com',
  emails: {
    admissions: 'admissions@example.com',
    press: 'monographs@example.com',
    legal: 'chancellery@example.com',
  },

  company: {
    legalName: 'Helvetia Institute of Computation & Spatial Systems',
    address: 'Werkhofstrasse 18, Quadrangle B, 8005 Winterthur-Nord, CH (Fictional Campus)',
    founded: '1974',
    hours: 'Mon–Fri 08:00–20:00 CET · Fabrication Hall until 22:00',
    quadrangles: ['Quadrangle A — Formal Systems', 'Quadrangle B — Timber & Spatial Robotics', 'Folio Wing — Open Monograph Press'],
    facultyCount: 24,
    doctoralFellows: 38,
    studioRatio: '1:6',
  },

  academicTerm: {
    cycle: 'AY 2027–28 // AUTUMN MATRICULATION',
    note: 'ECTS-ALIGNED CURRICULUM · 75% MERIT & RESIDENCY FELLOWSHIPS · OPEN-ACCESS PRESS',
  },

  announcement: {
    text: 'Autumn 2027 B.Sc., M.Sc. & Doctoral Fellowship dossiers open — Priority deadline 15 January 2027',
    href: '/admissions/',
  },

  nav: [
    { label: 'Programs', href: '/programs/' },
    { label: 'Research Press', href: '/research/' },
    { label: 'Faculty', href: '/faculty/' },
    { label: 'Colloquia', href: '/events/' },
    { label: 'Admissions & Aid', href: '/admissions/' },
    { label: 'About', href: '/about/' },
  ],

  cta: {
    primary: { label: 'Admissions & Aid', href: '/admissions/' },
    secondary: { label: 'Explore Programs', href: '/programs/' },
    contact: { label: 'Contact Registrar', href: '/contact/' },
  },

  social: [
    { label: 'Open Archive Repository', href: 'https://archive.helvetia-demo.example.org/' },
    { label: 'Monograph Preprint Server', href: 'https://press.helvetia-demo.example.org/' },
    { label: 'Spatial Robotics Codebase', href: 'https://git.helvetia-demo.example.org/' },
  ],

  footer: {
    blurb:
      'An independent polytechnic institute uniting formal verification, robotic timber construction, climate grid computation, and an open-access academic monograph press.',
    columns: [
      {
        title: 'Academic Programs',
        links: [
          { label: 'All Degree Tracks', href: '/programs/' },
          { label: 'B.Sc. Computational Systems', href: '/programs/bsc-computational-systems/' },
          { label: 'M.Sc. Spatial Robotics', href: '/programs/msc-spatial-robotics/' },
          { label: 'Doctoral Fellowship', href: '/programs/doctoral-spatial-computation/' },
          { label: 'Summer Executive Studio', href: '/programs/summer-executive-studio/' },
        ],
      },
      {
        title: 'Research & Press',
        links: [
          { label: 'Open Monographs', href: '/research/' },
          { label: 'Monograph RSS Feed', href: '/research/rss.xml' },
          { label: 'Faculty Directory', href: '/faculty/' },
          { label: 'Public Colloquia', href: '/events/' },
        ],
      },
      {
        title: 'Admissions',
        links: [
          { label: 'Tuition & Aid Calculator', href: '/admissions/#planner' },
          { label: 'Deadlines & Dossier', href: '/admissions/#deadlines' },
          { label: 'Executive Enrolment', href: '/admissions/#enrolment' },
          { label: 'Registrar & Visits', href: '/contact/' },
        ],
      },
      {
        title: 'Governance & Legal',
        links: [
          { label: 'About the Institute', href: '/about/' },
          { label: 'Privacy Notice', href: '/privacy/' },
          { label: 'Terms of Study & Use', href: '/terms/' },
          { label: 'Tuition Refund Policy', href: '/refund/' },
        ],
      },
    ],
  },

  // Optional external admissions portal URL; if blank, application links route to /contact/ with prefilled query params.
  admissionsPortalUrl: '',

  // Payment links for application dossier fee, short executive course deposit, or print monograph folio.
  // Leave a link empty ('') to route visitors smoothly to /contact/?item=<key> for invoice or wire instructions.
  payments: {
    currency: 'EUR',
    symbol: '€',
    links: {
      'application-dossier': '',
      'executive-summer-studio': '',
      'monograph-print-folio': '',
    } satisfies Record<PaymentItemKey, string>,
  },

  // Optional form backend POST endpoint (e.g. 'https://forms.example.org/registrar').
  // When empty, /contact/ composes a structured mailto: message to site.email.
  formEndpoint: '',

  // External hostnames that should automatically receive rel="sponsored nofollow noopener" in Markdown prose.
  affiliateHosts: ['partner-books.example.org'],

  // Google AdSense publisher ID (e.g. 'ca-pub-1234567890123456').
  // When empty, zero third-party ad scripts are emitted and /ads.txt is not generated.
  ads: {
    adsenseClient: '',
    slots: {
      monograph: '',
    },
  },
} as const;

export type SiteConfig = typeof site;
export const isDemoOrigin = site.url === 'https://example.com';
