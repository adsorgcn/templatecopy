/** Structured data (JSON-LD) builders. Pages pass the result to <Base schema={...}>. */
import { site } from '../site.config';
import { absolute } from './util';

const orgId = `${site.url}/#organization`;
const eventId = `${site.url}/#event`;

export const organization = () => ({
  '@type': 'Organization',
  '@id': orgId,
  name: site.company.legalName,
  alternateName: site.name,
  url: site.url + '/',
  logo: absolute('/favicon.svg'),
  email: site.email,
  foundingDate: String(site.company.founded),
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

export function conferenceEvent(
  passes: { id: string; name: string; price: number }[],
  speakers: { id: string; name: string }[] = [],
) {
  return {
    '@type': 'Event',
    '@id': eventId,
    name: `${site.name} ${site.event.year}`,
    description: site.description,
    startDate: `${site.event.startDate}T09:00:00${site.event.utcOffset}`,
    endDate: `${site.event.endDate}T18:00:00${site.event.utcOffset}`,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: site.event.venueName,
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.event.venueAddress,
      },
    },
    image: [absolute('/og.png')],
    organizer: { '@id': orgId },
    performer: speakers.map((sp) => ({
      '@type': 'Person',
      name: sp.name,
      url: absolute(`/speakers/${sp.id}/`),
    })),
    offers: passes.map((p) => ({
      '@type': 'Offer',
      name: p.name,
      price: String(p.price),
      priceCurrency: site.payments.currency,
      availability: 'https://schema.org/InStock',
      url: absolute('/tickets/'),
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
  type: 'AboutPage' | 'ContactPage' | 'WebPage' | 'CollectionPage' | 'ProfilePage',
  name: string,
  path: string,
) => ({
  '@type': type,
  name,
  url: absolute(path),
  isPartOf: { '@id': `${site.url}/#website` },
});
