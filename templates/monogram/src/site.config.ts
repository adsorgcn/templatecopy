export type AdvisoryFormatId = 'critique-90' | 'audit-2w' | 'fractional-1d';

export interface AdvisoryFormat {
  id: AdvisoryFormatId;
  code: string;
  name: string;
  shortLabel: string;
  priceLabel: string;
  priceAmount: number;
  cadence: string;
  turnaround: string;
  syncRequirement: string;
  nextSlot: string;
  summary: string;
  idealFor: string;
  deliverables: string[];
  featured?: boolean;
}

export const site = {
  name: 'Henrik Lind',
  tagline: 'Principal systems designer and fractional product advisor',
  description:
    'Independent systems design practice of Henrik Lind. Interface architecture, design-token governance, fractional product advisory, living CV, and technical essays.',
  url: 'https://example.com',
  lang: 'en',
  email: 'henrik@henriklind.example.org',
  emails: {
    advisory: 'advisory@henriklind.example.org',
    editorial: 'notes@henriklind.example.org',
    legal: 'legal@henriklind.example.org',
  },
  principal: {
    name: 'Henrik Lind',
    monogram: 'HL',
    title: 'Principal Systems Designer & Fractional Advisor',
    location: 'Stockholm, Sweden',
    timezoneLabel: 'UTC+1 · CET',
    utcOffset: 1,
    localWorkStart: 9,
    localWorkEnd: 18,
    indexSpan: '2016–2026',
    experienceYears: 12,
  },
  company: {
    legalName: 'Henrik Lind Advisory AB',
    registration: 'SE-559901-4820 (Demo Entity)',
    address: 'Riddargatan 14B, 114 51 Stockholm, Sweden',
    founded: '2019',
  },
  availability: {
    badge: 'Q2 2027 · 1 SEAT OPEN',
    quarter: 'Q2 2027',
    nextAuditDate: 'May 12, 2027',
    note: 'Currently retaining two fractional teams; one 1-day/wk seat and two May audit windows remain open.',
  },
  announcement: {
    text: 'Index 2027.Q2 — One fractional principal seat (1 day/wk) and two fixed-scope architecture audits open',
    href: '/advisory/',
  },
  nav: [
    { label: 'Work', href: '/work/' },
    { label: 'Notes', href: '/notes/' },
    { label: 'Advisory', href: '/advisory/' },
    { label: 'CV', href: '/cv/' },
    { label: 'Now', href: '/now/' },
    { label: 'About', href: '/about/' },
  ],
  cta: {
    primary: { label: 'Advisory & Rates', href: '/advisory/' },
    secondary: { label: 'Direct Inquiry', href: '/contact/' },
  },
  social: [
    { label: 'Git Forge', href: 'https://git.example.org/henriklind' },
    { label: 'Specification Archive', href: 'https://specs.example.org/henrik-lind' },
    { label: 'Fediverse', href: 'https://social.example.org/@henrik' },
  ],
  footer: {
    blurb:
      'Independent systems architecture, interface specification, and fractional product direction maintained from Stockholm.',
    colophon:
      'Set in Inter, Newsreader & JetBrains Mono. Tri-mode reading paper, static HTML, zero third-party telemetry.',
    columns: [
      {
        title: 'Index',
        links: [
          { label: 'Selected Work (2021–2026)', href: '/work/' },
          { label: 'Essay Notebook', href: '/notes/' },
          { label: 'Advisory & Overlap', href: '/advisory/' },
          { label: 'Curriculum Vitae', href: '/cv/' },
          { label: 'Now Ledger', href: '/now/' },
        ],
      },
      {
        title: 'Practice',
        links: [
          { label: 'About & Method', href: '/about/' },
          { label: 'Contact & Brief', href: '/contact/' },
          { label: 'Notes RSS Feed', href: '/notes/rss.xml' },
          { label: 'LLMs Dossier', href: '/llms.txt' },
        ],
      },
      {
        title: 'Governance',
        links: [
          { label: 'Privacy Notice', href: '/privacy/' },
          { label: 'Terms of Engagement', href: '/terms/' },
          { label: 'Cancellation & Refund', href: '/refund/' },
        ],
      },
    ],
  },
  advisoryFormats: [
    {
      id: 'critique-90',
      code: 'FMT-01',
      name: '90-Min Architecture Critique',
      shortLabel: '90-Min Architecture Critique · $420',
      priceLabel: '$420',
      priceAmount: 420,
      cadence: 'Single fixed session',
      turnaround: 'Within 5 business days',
      syncRequirement: '1.5h live overlap required',
      nextSlot: 'May 6, 2027',
      summary:
        'Focused architectural teardown of one product workflow, state model, or token hierarchy with recorded walkthrough and written action memo.',
      idealFor: 'Founders or staff engineers validating a high-stakes interface refactor before committing sprint capacity.',
      deliverables: [
        'Pre-session review of your staging build, vector source, or repository',
        '90-minute recorded architecture critique & live diagramming call',
        'Annotated redline memo (Markdown + SVG schematics) within 24 hours',
        'Prioritized 30-day remediation sequence ranked by engineering cost',
      ],
      featured: false,
    },
    {
      id: 'audit-2w',
      code: 'FMT-02',
      name: '2-Week Design System Audit',
      shortLabel: '2-Week Design System Audit · $4,800',
      priceLabel: '$4,800',
      priceAmount: 4800,
      cadence: '10 business days · fixed fee',
      turnaround: 'Next window: May 12, 2027',
      syncRequirement: '2h/wk overlap (kickoff + readout)',
      nextSlot: 'May 12, 2027',
      summary:
        'End-to-end inspection of token taxonomy, component API surface, accessibility debt, and canvas-to-production drift across web or embedded UI.',
      idealFor: 'Product engineering teams consolidating multi-product UI debt or preparing a multi-paper theme architecture.',
      deliverables: [
        'Full token & CSS architecture audit across repository and design source',
        'Refactored semantic token schema (Light / Warm / Dark or multi-brand)',
        'Reference PR pruning dead variants and fixing keyboard/contrast regressions',
        'Executive & staff-engineering readout with 90-day adoption roadmap',
      ],
      featured: true,
    },
    {
      id: 'fractional-1d',
      code: 'FMT-03',
      name: 'Fractional Principal',
      shortLabel: 'Fractional Principal · 1 day/wk',
      priceLabel: '$3,600 / mo',
      priceAmount: 3600,
      cadence: '1 day/wk · quarterly retainer',
      turnaround: '1 seat open for Q2 2027',
      syncRequirement: '2–3h weekly sync window',
      nextSlot: 'June 2, 2027',
      summary:
        'Embedded principal-level design systems and product architecture leadership alongside your engineering leads—without full-time executive overhead.',
      idealFor: 'Technical B2B, infrastructure, and hardware-adjacent teams needing senior interface direction every week.',
      deliverables: [
        'Dedicated weekly architecture day (spec authorship, PR reviews, critiques)',
        'Direct async pairing with staff engineers in your issue tracker & Git forge',
        ' Hiring calibration & design-engineering rubric mentorship for internal ICs',
        'Quarterly interface longevity & performance scorecard for leadership',
      ],
      featured: false,
    },
  ] satisfies AdvisoryFormat[],
  bookingUrl: '',
  payments: {
    currency: 'USD',
    symbol: '$',
    links: {
      'critique-90': '',
      'audit-2w': '',
      'fractional-1d': '',
    } as Record<AdvisoryFormatId, string>,
  },
  formEndpoint: '',
  affiliateHosts: ['tools.example.org', 'books.example.org'],
  ads: {
    adsenseClient: '',
    slots: {
      notes: '',
    },
  },
};

export type SiteConfig = typeof site;
