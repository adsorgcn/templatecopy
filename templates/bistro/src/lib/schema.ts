/** Structured data (JSON-LD) builders for restaurant, menu, journal and legal pages. */
import { site } from '../site.config';
import { absolute } from './util';

const orgId = `${site.url}/#restaurant`;

export const restaurant = () => ({
  '@type': 'Restaurant',
  '@id': orgId,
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
  servesCuisine: ['Wood-Fired Cooking', 'Seasonal Bistro', 'Artisan Sourdough', 'Natural Wine'],
  priceRange: '$$$',
  acceptsReservations: true,
  hasMenu: absolute('/menu/'),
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

export const menuSchema = (sections: { name: string; items: { name: string; notes: string; price: number }[] }[]) => ({
  '@type': 'Menu',
  '@id': `${site.url}/menu/#menu`,
  name: `${site.name} Seasonal Menu`,
  url: absolute('/menu/'),
  inLanguage: site.lang,
  hasMenuSection: sections.map((sec) => ({
    '@type': 'MenuSection',
    name: sec.name,
    hasMenuItem: sec.items.map((item) => ({
      '@type': 'MenuItem',
      name: item.name,
      description: item.notes,
      offers: {
        '@type': 'Offer',
        price: String(item.price),
        priceCurrency: site.payments.currency,
      },
    })),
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
