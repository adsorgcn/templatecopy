import { site } from '../site.config';
import { absolute } from './format';

export function lodgingSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: site.name,
    legalName: site.company.legalName,
    description: site.description,
    url: site.url,
    email: site.email,
    telephone: site.phone || undefined,
    checkinTime: '15:00',
    checkoutTime: '11:00',
    numberOfRooms: site.stay.totalKeys,
    petsAllowed: true,
    currenciesAccepted: site.payments.currency,
    address: site.company.address
      ? {
          '@type': 'PostalAddress',
          streetAddress: site.company.address,
        }
      : undefined,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.coordinates.lat,
      longitude: site.coordinates.lng,
    },
  };
}

export function roomSchema(room: {
  slug: string;
  title: string;
  summary: string;
  areaSqm: number;
  maxGuests: number;
  bed: string;
  minRate: number;
  maxRate: number;
  amenities: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HotelRoom',
    name: `${room.title} — ${site.name}`,
    description: room.summary,
    url: absolute(`/rooms/${room.slug}/`),
    bed: room.bed,
    floorSize: {
      '@type': 'QuantitativeValue',
      value: room.areaSqm,
      unitCode: 'MTK',
    },
    occupancy: {
      '@type': 'QuantitativeValue',
      maxValue: room.maxGuests,
    },
    amenityFeature: room.amenities.map((a) => ({
      '@type': 'LocationFeatureSpecification',
      name: a,
      value: true,
    })),
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: site.payments.currency,
      lowPrice: room.minRate,
      highPrice: room.maxRate,
      availability: 'https://schema.org/InStock',
      url: absolute(`/book/?room=${room.slug}`),
    },
  };
}

export function articleSchema(post: {
  slug: string;
  title: string;
  description: string;
  date: Date;
  author: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date.toISOString(),
    author: {
      '@type': 'Person',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
    },
    mainEntityOfPage: absolute(`/journal/${post.slug}/`),
  };
}
