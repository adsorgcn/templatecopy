/** JSON-LD structured data builders for architectural brokerage & listings. */
import { site } from '../site.config';
import { absolute } from './util';

export function organizationSchema() {
  return {
    '@type': 'RealEstateAgent',
    '@id': absolute('/#organization'),
    name: site.name,
    legalName: site.company.legalName,
    url: site.url,
    email: site.email,
    description: site.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.company.address,
    },
  };
}

export function webPage(type: string, name: string, path: string, description: string = site.description) {
  return {
    '@type': type,
    '@id': absolute(path),
    url: absolute(path),
    name,
    description,
    isPartOf: { '@id': absolute('/#website') },
  };
}

export function breadcrumbs(items: { label: string; href?: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: absolute(item.href) } : {}),
    })),
  };
}

export function listingSchema(opts: {
  title: string;
  description: string;
  path: string;
  lotCode: string;
  price: number;
  tenure: 'sale' | 'rent' | 'sold';
  areaSqm: number;
  rooms: number;
  bedrooms: number;
  street: string;
  districtName: string;
}) {
  return {
    '@type': 'RealEstateListing',
    '@id': absolute(opts.path),
    url: absolute(opts.path),
    name: `${opts.lotCode} · ${opts.title}`,
    description: opts.description,
    offers: {
      '@type': 'Offer',
      price: opts.price,
      priceCurrency: site.payments.currency,
      availability:
        opts.tenure === 'sold' ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock',
    },
    about: {
      '@type': 'Apartment',
      name: opts.title,
      numberOfRooms: opts.rooms,
      numberOfBedrooms: opts.bedrooms,
      floorSize: {
        '@type': 'QuantitativeValue',
        value: opts.areaSqm,
        unitCode: 'MTK',
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${opts.street}, ${opts.districtName}`,
      },
    },
  };
}
