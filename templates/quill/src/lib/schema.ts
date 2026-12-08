/** Builders for the JSON-LD blocks printed by <Seo>. */
import { site } from '../site.config';

const abs = (path: string) => new URL(path, site.url).href;

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function article(opts: {
  path: string;
  title: string;
  description: string;
  published: Date;
  modified?: Date;
  authorName: string;
  authorPath: string;
  section: string;
  words: number;
}) {
  return {
    '@type': 'Article',
    '@id': `${abs(opts.path)}#article`,
    mainEntityOfPage: abs(opts.path),
    headline: opts.title,
    description: opts.description,
    datePublished: opts.published.toISOString(),
    dateModified: (opts.modified ?? opts.published).toISOString(),
    author: { '@type': 'Person', name: opts.authorName, url: abs(opts.authorPath) },
    publisher: { '@id': `${site.url}/#publisher` },
    articleSection: opts.section,
    wordCount: opts.words,
    image: abs(site.ogImage),
    inLanguage: site.lang,
    isAccessibleForFree: true,
  };
}

export function person(opts: { path: string; name: string; role: string; description: string; sameAs?: string[] }) {
  return {
    '@type': 'ProfilePage',
    url: abs(opts.path),
    mainEntity: {
      '@type': 'Person',
      name: opts.name,
      jobTitle: opts.role,
      description: opts.description,
      url: abs(opts.path),
      worksFor: { '@id': `${site.url}/#publisher` },
      ...(opts.sameAs?.length ? { sameAs: opts.sameAs } : {}),
    },
  };
}

export function collection(opts: { path: string; name: string; description: string; items: { name: string; path: string }[] }) {
  return {
    '@type': 'CollectionPage',
    url: abs(opts.path),
    name: opts.name,
    description: opts.description,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: opts.items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(item.path), name: item.name })),
    },
  };
}

export function podcastSeries(path: string) {
  return {
    '@type': 'PodcastSeries',
    '@id': `${abs(path)}#series`,
    name: site.podcast.name,
    description: site.podcast.description,
    url: abs(path),
    publisher: { '@id': `${site.url}/#publisher` },
  };
}

export function podcastEpisode(opts: {
  path: string;
  title: string;
  description: string;
  number: number;
  published: Date;
  duration: string;
  audio?: string;
}) {
  return {
    '@type': 'PodcastEpisode',
    url: abs(opts.path),
    name: opts.title,
    description: opts.description,
    episodeNumber: opts.number,
    datePublished: opts.published.toISOString(),
    timeRequired: opts.duration,
    partOfSeries: { '@id': `${abs('/podcast/')}#series` },
    ...(opts.audio ? { associatedMedia: { '@type': 'MediaObject', contentUrl: abs(opts.audio) } } : {}),
  };
}

export function membershipProduct(plans: { name: string; price: number; period: 'month' | 'year'; url: string }[]) {
  return {
    '@type': 'Product',
    name: `${site.name} membership`,
    description: `Reader-supported membership of ${site.name}.`,
    brand: { '@id': `${site.url}/#publisher` },
    offers: plans.map((p) => ({
      '@type': 'Offer',
      name: `${p.name} (${p.period}ly)`,
      price: p.price,
      priceCurrency: site.membership.currencyCode,
      url: p.url.startsWith('http') ? p.url : abs(p.url),
      availability: 'https://schema.org/InStock',
    })),
  };
}
