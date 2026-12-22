/**
 * Structured data (JSON-LD) builders.
 * IMPORTANT: Never emit fake user `aggregateRating` or fabricated review stars.
 * Editorial benchmarks use factual `Dataset`, `ItemList`, and `TechArticle` measurements.
 */
import { site } from '../site.config';
import { absolute } from './util';

const orgId = `${site.url}/#organization`;
const webId = `${site.url}/#website`;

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
  '@id': webId,
  name: site.name,
  url: site.url + '/',
  description: site.description,
  publisher: { '@id': orgId },
  inLanguage: site.lang,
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

export const datasetSchema = (o: {
  name: string;
  description: string;
  path: string;
  contenderCount: number;
}) => ({
  '@type': 'Dataset',
  name: o.name,
  description: o.description,
  url: absolute(o.path),
  creator: { '@id': orgId },
  isAccessibleForFree: true,
  measurementTechnique: `Bare-metal benchmark harness (${site.harness.version}), ${site.harness.runsPerPoint} runs per workload point with ${site.harness.confidenceLevel} bootstrap intervals.`,
  variableMeasured: [
    'p50 Median Latency (ms)',
    'p99 Tail Latency (ms)',
    'Cold-Start Time to First Byte (ms)',
    'Normalized Cost per 1M Operations (USD)',
    '90-Day Availability (%)',
    'Portability & License Openness Score',
  ],
  size: `${o.contenderCount} benchmarked platforms`,
});

export const leaderboardList = (items: { name: string; slug: string; position: number; summary: string }[]) => ({
  '@type': 'ItemList',
  name: `${site.name} Reproducible Benchmark Leaderboard (${site.harness.cycle})`,
  itemListOrder: 'https://schema.org/ItemListOrderDescending',
  numberOfItems: items.length,
  itemListElement: items.map((c) => ({
    '@type': 'ListItem',
    position: c.position,
    name: c.name,
    description: c.summary,
    url: absolute(`/reviews/${c.slug}/`),
  })),
});

export const techArticle = (o: {
  title: string;
  description: string;
  path: string;
  date: Date;
  updated?: Date;
  author?: string;
}) => ({
  '@type': 'TechArticle',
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
  isPartOf: { '@id': webId },
});
