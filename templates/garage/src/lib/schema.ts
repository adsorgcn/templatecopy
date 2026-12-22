/** Structured data (JSON-LD) builders passed to <Base schema={...}>. */
import { site } from '../site.config';
import { absolute } from './util';

const orgId = `${site.url}/#workshop`;

export const autoRepairShop = () => ({
  '@type': 'AutoRepair',
  '@id': orgId,
  name: site.company.legalName,
  alternateName: site.name,
  url: site.url + '/',
  logo: absolute('/favicon.svg'),
  image: absolute('/og.png'),
  email: site.email,
  ...(site.phone ? { telephone: site.phone } : {}),
  foundingDate: String(site.company.founded),
  description: site.description,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.company.address,
  },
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

export const serviceDepartment = (o: {
  name: string;
  description: string;
  path: string;
  flatRateFrom: number;
}) => ({
  '@type': 'Service',
  name: o.name,
  description: o.description,
  provider: { '@id': orgId },
  url: absolute(o.path),
  offers: {
    '@type': 'Offer',
    price: String(o.flatRateFrom),
    priceCurrency: site.payments.currency,
    url: absolute(o.path),
  },
});

export function depositCatalog(
  deposits: { title: string; price: number; summary: string }[],
  path = '/job-card/',
) {
  return {
    '@type': 'Service',
    name: `${site.name} Fixed-Fee Diagnostics & Pre-Purchase Inspections`,
    provider: { '@id': orgId },
    description: site.description,
    url: absolute(path),
    offers: deposits.map((d) => ({
      '@type': 'Offer',
      name: d.title,
      description: d.summary,
      price: String(d.price),
      priceCurrency: site.payments.currency,
      url: absolute(path),
    })),
  };
}

export const breadcrumbs = (items: { label: string; href: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.label,
    item: absolute(item.href),
  })),
});

export const techBulletin = (o: {
  title: string;
  description: string;
  path: string;
  date: Date;
  updated?: Date;
  author?: string;
}) => ({
  '@type': 'TechArticle',
  headline: o.title,
  description: o.description,
  url: absolute(o.path),
  mainEntityOfPage: absolute(o.path),
  datePublished: o.date.toISOString(),
  dateModified: (o.updated ?? o.date).toISOString(),
  image: absolute('/og.png'),
  author: o.author ? { '@type': 'Person', name: o.author } : { '@id': orgId },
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
  type: 'AboutPage' | 'ContactPage' | 'WebPage' | 'CollectionPage',
  name: string,
  path: string,
) => ({
  '@type': type,
  name,
  url: absolute(path),
  isPartOf: { '@id': `${site.url}/#website` },
});
