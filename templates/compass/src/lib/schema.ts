/** Structured data (JSON-LD) builders passed to <Base schema={...}>. */
import { site } from '../site.config';
import { absolute } from './util';

const orgId = `${site.url}/#organization`;

export const organization = () => ({
  '@type': 'TravelAgency',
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

export const touristTrip = (o: {
  name: string;
  description: string;
  path: string;
  tariff: number;
  region: string;
  stages: { day: string; title: string; note: string }[];
}) => ({
  '@type': 'TouristTrip',
  name: o.name,
  description: o.description,
  url: absolute(o.path),
  touristType: 'Small-group backcountry walkers and endurance touring cyclists',
  provider: { '@id': orgId },
  itinerary: {
    '@type': 'ItemList',
    numberOfItems: o.stages.length,
    itemListElement: o.stages.map((s, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: `${s.day}: ${s.title}`,
      description: s.note,
    })),
  },
  offers: {
    '@type': 'Offer',
    price: String(o.tariff),
    priceCurrency: site.payments.currency,
    availability: 'https://schema.org/LimitedAvailability',
    url: absolute('/book/'),
  },
});

export const tariffOffers = (tariffs: { name: string; price: number; summary: string }[]) => ({
  '@type': 'Service',
  name: `${site.name} Expedition Berths & Private Ridge Charters`,
  provider: { '@id': orgId },
  description: site.description,
  url: absolute('/book/'),
  offers: tariffs.map((t) => ({
    '@type': 'Offer',
    name: t.name,
    description: t.summary,
    price: String(t.price),
    priceCurrency: site.payments.currency,
    url: absolute('/book/'),
  })),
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
  title: string;
  description: string;
  path: string;
  date: Date;
  updated?: Date;
  author?: string;
}) => ({
  '@type': 'BlogPosting',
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
