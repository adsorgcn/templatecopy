/** JSON-LD structured data builders for SEO and Google Jobs rich results. */
import { site } from '../site.config';
import { absolute, isoDate } from './util';

export function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.name,
    legalName: site.company.legalName,
    url: `${site.url}/`,
    email: site.email,
    logo: absolute('/og.png'),
    sameAs: site.social.filter((s) => /^https?:\/\//i.test(s.href)).map((s) => s.href),
  };
}

export function webSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: `${site.url}/`,
    name: site.name,
    description: site.description,
    publisher: { '@id': `${site.url}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${site.url}/jobs/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function webPageSchema(
  type: string,
  name: string,
  path: string,
  description: string = site.description,
) {
  return {
    '@type': type,
    '@id': absolute(path),
    url: absolute(path),
    name,
    description,
    isPartOf: { '@id': `${site.url}/#website` },
  };
}

export function breadcrumbSchema(items: { label: string; href: string }[]) {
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

export interface JobSchemaInput {
  slug: string;
  title: string;
  summary: string;
  posted: Date;
  validThrough: Date;
  workMode: 'Remote' | 'Hybrid';
  locationNote: string;
  salaryMin: number;
  salaryMax: number;
  companyName: string;
  companyWebsite: string;
  companyHq: string;
}

export function jobPostingSchema(job: JobSchemaInput) {
  const base: Record<string, unknown> = {
    '@type': 'JobPosting',
    title: job.title,
    description: job.summary,
    datePosted: isoDate(job.posted),
    validThrough: `${isoDate(job.validThrough)}T23:59:59Z`,
    employmentType: 'FULL_TIME',
    url: absolute(`/jobs/${job.slug}/`),
    directApply: true,
    hiringOrganization: {
      '@type': 'Organization',
      name: job.companyName,
      sameAs: job.companyWebsite,
    },
    baseSalary: {
      '@type': 'MonetaryAmount',
      currency: site.payments.currency,
      value: {
        '@type': 'QuantitativeValue',
        minValue: job.salaryMin,
        maxValue: job.salaryMax,
        unitText: 'YEAR',
      },
    },
  };

  if (job.workMode === 'Remote') {
    base.jobLocationType = 'TELECOMMUTE';
    base.applicantLocationRequirements = {
      '@type': 'Country',
      name: job.locationNote,
    };
  } else {
    base.jobLocation = {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: job.companyHq,
      },
    };
  }

  return base;
}

export function blogPostingSchema(post: {
  slug: string;
  title: string;
  description: string;
  date: Date;
  updated?: Date;
  authorName: string;
  authorRole: string;
}) {
  return {
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    url: absolute(`/blog/${post.slug}/`),
    datePublished: post.date.toISOString(),
    dateModified: (post.updated ?? post.date).toISOString(),
    image: absolute('/og.png'),
    author: {
      '@type': 'Person',
      name: post.authorName,
      jobTitle: post.authorRole,
    },
    publisher: { '@id': `${site.url}/#organization` },
  };
}
