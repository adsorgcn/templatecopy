/**
 * Schema.org JSON-LD builders for protocol pages, software SDKs, research articles and FAQs.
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

export function softwareSchema() {
  return {
    '@type': 'SoftwareSourceCode',
    '@id': `${site.url}/#protocol`,
    name: `${site.name} Prover & Verifier SDK`,
    description: site.description,
    version: site.protocolVersion,
    programmingLanguage: ['Rust', 'TypeScript'],
    license: site.coreLicense,
    codeRepository: site.repoUrl,
    author: { '@id': `${site.url}/#organization` },
  };
}

export function webPage(type: string, name: string, path: string, description: string = site.description) {
  return {
    '@type': type,
    '@id': absolute(path),
    url: absolute(path),
    name,
    description,
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      name: site.name,
      url: site.url,
    },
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

export function articleSchema(opts: {
  title: string;
  description: string;
  path: string;
  published: Date;
  modified?: Date;
  authorName: string;
  tags?: string[];
}) {
  return {
    '@type': 'TechArticle',
    headline: opts.title,
    description: opts.description,
    url: absolute(opts.path),
    datePublished: opts.published.toISOString(),
    dateModified: (opts.modified ?? opts.published).toISOString(),
    author: {
      '@type': 'Person',
      name: opts.authorName,
    },
    publisher: { '@id': `${site.url}/#organization` },
    keywords: opts.tags?.join(', '),
  };
}
