/** Structured data (JSON-LD) builders passed to <Base schema={...}>. */
import { site } from '../site.config';
import { absolute } from './util';

const orgId = `${site.url}/#organization`;

export const organization = () => ({
  '@type': ['LegalService', 'AccountingService', 'ProfessionalService'],
  '@id': orgId,
  name: site.company.legalName,
  alternateName: site.name,
  url: site.url + '/',
  logo: absolute('/favicon.svg'),
  image: absolute('/og.png'),
  email: site.email,
  foundingDate: String(site.company.founded),
  description: site.description,
  sameAs: site.social.map((s) => s.href),
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  name: site.name,
  url: site.url + '/',
  description: site.description,
  publisher: { '@id': orgId },
  inLanguage: site.lang,
});

export function feeScheduleCatalog(fees: { name: string; price: number | null; blurb: string }[]) {
  const priced = fees.filter((p): p is { name: string; price: number; blurb: string } => typeof p.price === 'number');
  return {
    '@type': 'Service',
    name: `${site.name} Fixed-Fee & Retainer Advisory Schedules`,
    provider: { '@id': orgId },
    description: site.description,
    url: absolute('/fees/'),
    offers: priced.map((p) => ({
      '@type': 'Offer',
      name: p.name,
      description: p.blurb,
      price: String(p.price),
      priceCurrency: site.payments.currency,
      url: absolute('/fees/'),
    })),
  };
}

export const practiceService = (o: { name: string; description: string; path: string; feeBand: string }) => ({
  '@type': 'Service',
  name: o.name,
  description: `${o.description} (${o.feeBand})`,
  provider: { '@id': orgId },
  url: absolute(o.path),
});

export const partnerPerson = (o: {
  name: string;
  role: string;
  description: string;
  path: string;
  languages: string[];
}) => ({
  '@type': 'Person',
  name: o.name,
  jobTitle: o.role,
  description: o.description,
  url: absolute(o.path),
  knowsLanguage: o.languages,
  worksFor: { '@id': orgId },
});

export const breadcrumbs = (items: { label: string; href: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.label,
    item: absolute(item.href),
  })),
});

export const article = (o: {
  type?: 'Article' | 'BlogPosting';
  title: string;
  description: string;
  path: string;
  date: Date;
  updated?: Date;
  author?: string;
  authorPath?: string;
}) => ({
  '@type': o.type ?? 'Article',
  headline: o.title,
  description: o.description,
  url: absolute(o.path),
  mainEntityOfPage: absolute(o.path),
  datePublished: o.date.toISOString(),
  dateModified: (o.updated ?? o.date).toISOString(),
  image: absolute('/og.png'),
  author: o.author
    ? { '@type': 'Person', name: o.author, ...(o.authorPath ? { url: absolute(o.authorPath) } : {}) }
    : { '@id': orgId },
  publisher: { '@id': orgId },
});

export const faqPage = (items: { question: string; answer: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((q) => ({
    '@type': 'Question',
    name: q.question,
    acceptedAnswer: { '@type': 'Answer', text: q.answer },
  })),
});

export const webPage = (
  type: 'AboutPage' | 'ContactPage' | 'WebPage' | 'CollectionPage' | 'ProfilePage',
  name: string,
  path: string,
) => ({
  '@type': type,
  name,
  url: absolute(path),
  isPartOf: { '@id': `${site.url}/#website` },
});
