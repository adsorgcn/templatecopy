/** Structured data (JSON-LD) builders passed to <Base schema={...}>. */
import { site } from '../site.config';
import { absolute } from './util';

const clubId = `${site.url}/#club`;

export const exerciseGym = () => ({
  '@type': 'ExerciseGym',
  '@id': clubId,
  name: site.company.legalName,
  alternateName: site.name,
  url: site.url + '/',
  logo: absolute('/favicon.svg'),
  image: absolute('/og.png'),
  email: site.email,
  foundingDate: String(site.company.founded),
  description: site.description,
  openingHours: 'Mo-Fr 05:45-21:00, Sa-Su 07:00-17:30',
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
  publisher: { '@id': clubId },
  inLanguage: site.lang,
});

export function membershipCatalog(tiers: { name: string; price: number; blurb: string }[]) {
  return {
    '@type': 'Service',
    name: `${site.name} Memberships & Class Packs`,
    provider: { '@id': clubId },
    description: site.description,
    url: absolute('/memberships/'),
    offers: tiers.map((t) => ({
      '@type': 'Offer',
      name: t.name,
      description: t.blurb,
      price: String(t.price),
      priceCurrency: site.payments.currency,
      url: absolute('/memberships/'),
    })),
  };
}

export const programCourse = (o: { name: string; description: string; path: string; modality: string }) => ({
  '@type': 'Service',
  serviceType: o.modality,
  name: o.name,
  description: o.description,
  provider: { '@id': clubId },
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
  type?: 'BlogPosting' | 'Article';
  title: string;
  description: string;
  path: string;
  date: Date;
  updated?: Date;
  author?: string;
}) => ({
  '@type': o.type ?? 'Article',
  headline: o.title,
  description: o.description,
  url: absolute(o.path),
  mainEntityOfPage: absolute(o.path),
  datePublished: o.date.toISOString(),
  dateModified: (o.updated ?? o.date).toISOString(),
  image: absolute('/og.png'),
  author: o.author ? { '@type': 'Person', name: o.author } : { '@id': clubId },
  publisher: { '@id': clubId },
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
