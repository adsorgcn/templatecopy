/** Structured data (JSON-LD) builders for Kunsthalle exhibitions, editioned artworks and essays. */
import { site } from '../site.config';
import { absolute, isoDate } from './util';

const orgId = `${site.url}/#organization`;

export const artGallery = () => ({
  '@type': 'ArtGallery',
  '@id': orgId,
  name: site.company.legalName,
  alternateName: site.name,
  url: site.url + '/',
  logo: absolute('/favicon.svg'),
  image: absolute('/og.png'),
  email: site.email,
  foundingDate: String(site.company.founded),
  description: site.description,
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

export const exhibitionEvent = (o: {
  name: string;
  description: string;
  path: string;
  startDate: Date;
  endDate: Date;
  room: string;
}) => ({
  '@type': 'ExhibitionEvent',
  name: o.name,
  description: o.description,
  url: absolute(o.path),
  startDate: isoDate(o.startDate),
  endDate: isoDate(o.endDate),
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: {
    '@type': 'Place',
    name: `${site.name} — ${o.room}`,
    address: site.company.address,
  },
  organizer: { '@id': orgId },
});

export const visualArtwork = (o: {
  title: string;
  artist: string;
  year: number;
  medium: string;
  widthCm: number;
  heightCm: number;
  editionTotal: number;
  price: number;
  available: boolean;
  path: string;
  description: string;
}) => ({
  '@type': 'VisualArtwork',
  name: o.title,
  creator: { '@type': 'Person', name: o.artist },
  dateCreated: String(o.year),
  artMedium: o.medium,
  artEdition: o.editionTotal,
  width: { '@type': 'QuantitativeValue', value: o.widthCm, unitCode: 'CMT' },
  height: { '@type': 'QuantitativeValue', value: o.heightCm, unitCode: 'CMT' },
  description: o.description,
  url: absolute(o.path),
  offers: {
    '@type': 'Offer',
    price: String(o.price),
    priceCurrency: site.payments.currency,
    availability: o.available ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut',
    url: absolute(o.path),
  },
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
  '@type': 'Article',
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
