/** Structured data (JSON-LD) builders passed to <Base schema={...}>. */
import { site } from '../site.config';
import { absolute, tariffTiers } from './util';

const orgId = `${site.url}/#organization`;

export const organization = () => ({
  '@type': 'AutoRental',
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

export const vehicleOffer = (v: {
  name: string;
  summary: string;
  path: string;
  dailyRate: number;
  category: string;
}) => {
  const tiers = tariffTiers(v.dailyRate);
  return {
    '@type': 'Product',
    name: v.name,
    category: v.category,
    description: v.summary,
    brand: { '@type': 'Brand', name: site.name },
    url: absolute(v.path),
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: String(tiers.day14),
      highPrice: String(tiers.day1),
      priceCurrency: site.payments.currency,
      availability: 'https://schema.org/InStock',
      url: absolute(v.path),
    },
  };
};

export function passCatalog(passes: { name: string; price: number; blurb: string }[]) {
  return {
    '@type': 'OfferCatalog',
    name: `${site.name} Seasonal Touring & Charter Club Passes`,
    url: absolute('/club/'),
    itemListElement: passes.map((p) => ({
      '@type': 'Offer',
      name: p.name,
      description: p.blurb,
      price: String(p.price),
      priceCurrency: site.payments.currency,
      url: absolute('/club/'),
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
  type?: 'BlogPosting' | 'TechArticle' | 'Article';
  title: string;
  description: string;
  path: string;
  date: Date;
  updated?: Date;
  author?: string;
}) => ({
  '@type': o.type ?? 'Article',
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
