import { site } from '../site.config';
import { absolute } from './format';

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    legalName: site.company.legalName,
    url: site.url,
    email: site.email,
    foundingDate: String(site.company.founded),
    ...(site.company.address ? { address: site.company.address } : {}),
    sameAs: site.social.map((s) => s.href),
  };
}

export function productSchema(item: {
  slug: string;
  title: string;
  summary: string;
  price: number;
  category: string;
  version: string;
}) {
  const offers = site.seatTiers.map((tier) => ({
    '@type': 'Offer',
    name: `${tier.label} Perpetual License (${tier.seats})`,
    price: String(Math.round(item.price * tier.multiplier)),
    priceCurrency: site.payments.currency,
    availability: 'https://schema.org/InStock',
    url: absolute(`/catalog/${item.slug}/`),
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: item.title,
    description: item.summary,
    category: item.category,
    releaseDate: site.edition.updated,
    sku: `KC-${item.slug.toUpperCase()}`,
    brand: {
      '@type': 'Brand',
      name: site.name,
    },
    offers,
  };
}

export function articleSchema(post: {
  slug: string;
  title: string;
  description: string;
  date: Date;
  updated?: Date;
  authorName: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: post.title,
    description: post.description,
    datePublished: post.date.toISOString(),
    dateModified: (post.updated ?? post.date).toISOString(),
    author: {
      '@type': 'Person',
      name: post.authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
    },
    mainEntityOfPage: absolute(`/journal/${post.slug}/`),
    image: absolute(site.ogImage),
  };
}
