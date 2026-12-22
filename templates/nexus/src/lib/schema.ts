/**
 * Structured data (JSON-LD) helpers.
 * Note: No fake `aggregateRating` or `review` fields are emitted.
 */
import { site } from '../site.config';
import { absolute } from './util';

export function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.company.legalName,
    alternateName: site.name,
    url: site.url,
    email: site.email,
    foundingDate: String(site.company.founded),
    sameAs: site.social.map((s) => s.href),
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description: site.description,
    publisher: { '@id': `${site.url}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${site.url}/skills/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function skillPackageSchema(opts: {
  slug: string;
  title: string;
  summary: string;
  version: string;
  kind: string;
  tier: 'Free' | 'Pro';
}) {
  return {
    '@type': 'SoftwareSourceCode',
    name: opts.title,
    description: opts.summary,
    version: opts.version,
    url: absolute(`/skills/${opts.slug}/`),
    programmingLanguage: 'JSON Schema / Markdown Manifest',
    runtimePlatform: opts.kind,
    isAccessibleForFree: opts.tier === 'Free',
    author: { '@id': `${site.url}/#organization` },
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
  return {
    '@type': 'TechArticle',
    headline: opts.title,
    description: opts.description,
    url: absolute(`/blog/${opts.slug}/`),
    image: absolute('/og.png'),
    datePublished: opts.date.toISOString(),
    dateModified: (opts.updated ?? opts.date).toISOString(),
    author: {
      '@type': 'Person',
      name: opts.authorName,
    },
    publisher: { '@id': `${site.url}/#organization` },
  };
}
