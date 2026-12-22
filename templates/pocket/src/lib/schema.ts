/**
 * JSON-LD structured data builders passed to <Base schema={...}>.
 * Note: SoftwareApplication intentionally omits aggregateRating and review unless
 * verified real ratings exist — never ship synthetic rating markup.
 */
import { site } from '../site.config';
import { absolute } from './util';

const orgId = `${site.url}/#organization`;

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

export function softwareApp(plans: { name: string; price: number }[]) {
  return {
    '@type': 'SoftwareApplication',
    name: site.name,
    softwareVersion: site.release.version,
    applicationCategory: 'ProductivityApplication',
    operatingSystem: 'Handset Touch OS, Pocket Slate OS, Desktop arm64 and x64',
    description: site.description,
    url: site.url + '/',
    downloadUrl: absolute('/download/'),
    publisher: { '@id': orgId },
    offers: plans.map((p) => ({
      '@type': 'Offer',
      name: p.name,
      price: String(p.price),
      priceCurrency: site.payments.currency,
      url: absolute('/pricing/'),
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
  '@type': o.type ?? 'BlogPosting',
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
