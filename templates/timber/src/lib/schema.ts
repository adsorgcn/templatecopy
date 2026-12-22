/** Structured data (JSON-LD) builders passed to <Base schema={...}>. */
import { site } from '../site.config';
import { absolute } from './util';

const orgId = `${site.url}/#organization`;

export const organization = () => ({
  '@type': 'HomeAndConstructionBusiness',
  '@id': orgId,
  name: site.company.legalName,
  alternateName: site.name,
  url: site.url + '/',
  logo: absolute('/favicon.svg'),
  image: absolute('/og.png'),
  email: site.email,
  telephone: site.phone,
  foundingDate: String(site.company.founded),
  description: site.description,
  areaServed: site.company.regions,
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

export function serviceCatalog(packages: { name: string; price: number; summary: string }[]) {
  return {
    '@type': 'Service',
    name: `${site.name} Architectural Joinery, Extensions & Measured Surveys`,
    provider: { '@id': orgId },
    description: site.description,
    url: absolute('/estimator/'),
    offers: packages.map((p) => ({
      '@type': 'Offer',
      name: p.name,
      description: p.summary,
      price: String(p.price),
      priceCurrency: site.payments.currency,
      url: absolute('/estimator/#survey-package'),
    })),
  };
}

export const projectItem = (o: {
  name: string;
  description: string;
  path: string;
  date: Date;
  areaSqm: number;
  timberSpecies: string;
}) => ({
  '@type': 'CreativeWork',
  name: o.name,
  description: `${o.description} (${o.areaSqm} m², ${o.timberSpecies})`,
  creator: { '@id': orgId },
  dateCreated: o.date.toISOString(),
  url: absolute(o.path),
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
  type?: 'BlogPosting' | 'TechArticle' | 'Article';
  title: string;
  description: string;
  path: string;
  date: Date;
  updated?: Date;
  author?: string;
}) => ({
  '@type': o.type ?? 'TechArticle',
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
