// JSON-LD (structured data) builders. Pages pass the result to <Base jsonLd={…}>.
import { site } from '../site.config';

export const abs = (path: string) => new URL(path, site.url + '/').toString();

export function organization() {
  return {
    '@type': 'EducationalOrganization',
    '@id': abs('/#organization'),
    name: site.name,
    url: abs('/'),
    email: site.email,
    description: site.description,
    foundingDate: String(site.founded),
    logo: abs('/favicon.svg'),
    sameAs: site.social.map((s) => s.href),
  };
}

export function website() {
  return {
    '@type': 'WebSite',
    '@id': abs('/#website'),
    name: site.name,
    url: abs('/'),
    description: site.description,
    inLanguage: site.lang,
    publisher: { '@id': abs('/#organization') },
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function itemList(name: string, paths: { name: string; path: string }[]) {
  return {
    '@type': 'ItemList',
    name,
    itemListElement: paths.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: abs(p.path) })),
  };
}

export function person(t: { name: string; role: string; slug: string; links?: readonly { href: string }[] }) {
  return {
    '@type': 'Person',
    name: t.name,
    jobTitle: t.role,
    url: abs(`/teachers/${t.slug}/`),
    worksFor: { '@id': abs('/#organization') },
    sameAs: (t.links ?? []).map((l) => l.href).filter((h) => /^https?:/.test(h)),
  };
}

export function faqPage(items: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  };
}

export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
