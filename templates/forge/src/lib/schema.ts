/**
 * JSON-LD structured data builders for industrial OEM manufacturing, products,
 * technical DFM articles, FAQs and breadcrumbs.
 */
import { site } from '../site.config';
import { absolute } from './util';

export function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': absolute('/#organization'),
    name: site.name,
    legalName: site.company.legalName,
    url: site.url,
    description: site.description,
    email: site.email,
    foundingDate: String(site.company.founded),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.company.address,
    },
    sameAs: site.social.map((s) => s.href),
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
    about: { '@id': absolute('/#organization') },
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': absolute('/#website'),
    url: site.url,
    name: site.name,
    description: site.description,
    publisher: { '@id': absolute('/#organization') },
  };
}

export function breadcrumbs(items: { label: string; href: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: absolute(item.href),
    })),
  };
}

export function productSchema(opts: {
  slug: string;
  partNo: string;
  name: string;
  description: string;
  material: string;
  lowPrice: number;
  highPrice: number;
}) {
  const url = absolute(`/products/${opts.slug}/`);
  return {
    '@type': 'Product',
    '@id': url,
    name: `${opts.partNo} — ${opts.name}`,
    sku: opts.partNo,
    mpn: opts.partNo,
    description: opts.description,
    material: opts.material,
    brand: { '@type': 'Brand', name: site.name },
    manufacturer: { '@id': absolute('/#organization') },
    offers: {
      '@type': 'AggregateOffer',
      url,
      priceCurrency: site.payments.currency,
      lowPrice: opts.lowPrice.toFixed(2),
      highPrice: opts.highPrice.toFixed(2),
      offerCount: 4,
      availability: 'https://schema.org/InStock',
    },
  };
}

export function articleSchema(opts: {
  slug: string;
  title: string;
  description: string;
  date: Date;
  updated?: Date;
  authorName: string;
}) {
  const url = absolute(`/notes/${opts.slug}/`);
  return {
    '@type': 'TechArticle',
    '@id': url,
    headline: opts.title,
    description: opts.description,
    datePublished: opts.date.toISOString(),
    dateModified: (opts.updated ?? opts.date).toISOString(),
    author: { '@type': 'Person', name: opts.authorName },
    publisher: { '@id': absolute('/#organization') },
    mainEntityOfPage: url,
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: q.answer,
      },
    })),
  };
}
