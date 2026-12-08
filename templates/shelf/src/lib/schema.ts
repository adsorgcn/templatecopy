// JSON-LD builders. Each returns a plain object the Seo component prints.
import { site } from '../site.config';
import { absolute } from './format';

const ctx = 'https://schema.org';

export const organization = () => ({
  '@context': ctx,
  '@type': 'Organization',
  '@id': absolute('/#org'),
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  email: site.email,
  logo: absolute('/favicon.svg'),
  sameAs: site.social.map((s) => s.url),
  ...(site.address ? { address: { '@type': 'PostalAddress', streetAddress: site.address } } : {}),
});

export const website = () => ({
  '@context': ctx,
  '@type': 'WebSite',
  '@id': absolute('/#website'),
  name: site.name,
  description: site.description,
  url: site.url,
  inLanguage: site.lang,
  publisher: { '@id': absolute('/#org') },
});

export const webPage = (type: string, name: string, description: string, path: string) => ({
  '@context': ctx,
  '@type': type,
  name,
  description,
  url: absolute(path),
  isPartOf: { '@id': absolute('/#website') },
});

export const itemList = (name: string, path: string, items: { name: string; path: string }[]) => ({
  '@context': ctx,
  '@type': 'CollectionPage',
  name,
  url: absolute(path),
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: absolute(it.path) })),
  },
});

export const article = (o: { title: string; description: string; path: string; date: Date; author: string; image?: string }) => ({
  '@context': ctx,
  '@type': 'BlogPosting',
  headline: o.title,
  description: o.description,
  url: absolute(o.path),
  mainEntityOfPage: absolute(o.path),
  datePublished: o.date.toISOString(),
  dateModified: o.date.toISOString(),
  author: { '@type': 'Person', name: o.author },
  publisher: { '@id': absolute('/#org') },
  image: absolute(o.image ?? site.ogImage),
  inLanguage: site.lang,
});
