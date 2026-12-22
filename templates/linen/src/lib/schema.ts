/** Structured data (JSON-LD) builders for local clinic/practice SEO. */
import { site } from '../site.config';
import { absolute } from './util';

const clinicId = `${site.url}/#practice`;
const websiteId = `${site.url}/#website`;

export const practiceSchema = () => ({
  '@type': ['MedicalBusiness', 'LocalBusiness'],
  '@id': clinicId,
  name: site.name,
  legalName: site.company.legalName,
  description: site.description,
  url: site.url + '/',
  logo: absolute('/favicon.svg'),
  image: absolute('/og.png'),
  email: site.email,
  ...(site.phone ? { telephone: site.phone } : {}),
  ...(site.company.address
    ? {
        address: {
          '@type': 'PostalAddress',
          streetAddress: site.company.address,
        },
      }
    : {}),
  priceRange: '$$',
  currenciesAccepted: site.payments.currency,
  sameAs: site.social.map((s) => s.href),
});

export const websiteSchema = () => ({
  '@type': 'WebSite',
  '@id': websiteId,
  name: site.name,
  url: site.url + '/',
  description: site.description,
  publisher: { '@id': clinicId },
  inLanguage: site.lang,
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

export const serviceSchema = (o: {
  name: string;
  description: string;
  path: string;
  price: number;
  durationMinutes: number;
  practitionerName?: string;
}) => ({
  '@type': 'Service',
  name: o.name,
  description: o.description,
  url: absolute(o.path),
  provider: { '@id': clinicId },
  ...(o.practitionerName
    ? {
        performer: {
          '@type': 'Person',
          name: o.practitionerName,
        },
      }
    : {}),
  offers: {
    '@type': 'Offer',
    price: String(o.price),
    priceCurrency: site.payments.currency,
    url: absolute('/book/'),
  },
});

export const personSchema = (o: {
  name: string;
  role: string;
  credentials: string;
  bio: string;
  path: string;
  languages: string[];
}) => ({
  '@type': 'Person',
  name: o.name,
  jobTitle: `${o.role} (${o.credentials})`,
  description: o.bio,
  url: absolute(o.path),
  knowsLanguage: o.languages,
  worksFor: { '@id': clinicId },
});

export const articleSchema = (o: {
  title: string;
  description: string;
  path: string;
  date: Date;
  updated?: Date;
  authorName?: string;
}) => ({
  '@type': 'Article',
  headline: o.title,
  description: o.description,
  url: absolute(o.path),
  mainEntityOfPage: absolute(o.path),
  datePublished: o.date.toISOString(),
  dateModified: (o.updated ?? o.date).toISOString(),
  image: absolute('/og.png'),
  author: o.authorName ? { '@type': 'Person', name: o.authorName } : { '@id': clinicId },
  publisher: { '@id': clinicId },
});

export const faqSchema = (items: { question: string; answer: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((q) => ({
    '@type': 'Question',
    name: q.question,
    acceptedAnswer: { '@type': 'Answer', text: q.answer },
  })),
});

export const webPageSchema = (
  type: 'AboutPage' | 'ContactPage' | 'WebPage' | 'CollectionPage',
  name: string,
  path: string,
) => ({
  '@type': type,
  name,
  url: absolute(path),
  isPartOf: { '@id': websiteId },
});
