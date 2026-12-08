// Reads the collections and works out order, addresses and neighbours.
// Addresses are never typed by hand: chapter = position of the doc's group
// in site.config.ts, section = position inside the group by `order`.
import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../site.config';

export type Doc = CollectionEntry<'docs'>;
export type Endpoint = CollectionEntry<'api'>;

export interface Section {
  kind: 'doc';
  entry: Doc;
  address: string;
  href: string;
  title: string;
  description: string;
  chapter: { id: string; label: string; number: number };
  minutes: number;
}

export interface Reference {
  kind: 'api';
  entry: Endpoint;
  address: string;
  href: string;
  title: string;
  description: string;
  group: { id: string; label: string };
}

const byOrder = <T extends { data: { order: number; title: string } }>(a: T, b: T) =>
  a.data.order - b.data.order || a.data.title.localeCompare(b.data.title);

export const minutesToRead = (body = '') => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));

let docsCache: Promise<{ chapters: (typeof site.docGroups[number] & { number: number; items: Section[] })[]; flat: Section[] }> | undefined;

export function manual() {
  docsCache ??= (async () => {
    const all = await getCollection('docs');
    const chapters = site.docGroups.map((group, gi) => {
      const chapter = { id: group.id, label: group.label, number: gi + 1 };
      const items: Section[] = all
        .filter((d) => d.data.group === group.id)
        .sort(byOrder)
        .map((entry, i) => ({
          kind: 'doc',
          entry,
          address: `${gi + 1}.${i + 1}`,
          href: `/docs/${entry.id}/`,
          title: entry.data.title,
          description: entry.data.description,
          chapter,
          minutes: minutesToRead(entry.body),
        }));
      return { ...group, number: gi + 1, items };
    });
    return { chapters, flat: chapters.flatMap((c) => c.items) };
  })();
  return docsCache;
}

let apiCache: Promise<{ groups: (typeof site.api.groups[number] & { items: Reference[] })[]; flat: Reference[] }> | undefined;

export function reference() {
  apiCache ??= (async () => {
    const all = await getCollection('api');
    let n = 0;
    const groups = site.api.groups.map((group) => ({
      ...group,
      items: all
        .filter((e) => e.data.group === group.id)
        .sort(byOrder)
        .map((entry): Reference => ({
          kind: 'api',
          entry,
          address: `A.${++n}`,
          href: `/api/${entry.id}/`,
          title: entry.data.title,
          description: entry.data.description,
          group,
        })),
    }));
    return { groups, flat: groups.flatMap((g) => g.items) };
  })();
  return apiCache;
}

export async function changelog() {
  const all = await getCollection('changelog');
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const formatDate = (d: Date, style: 'long' | 'short' = 'long') =>
  d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Markdown → plain text, for search, llms-full.txt and descriptions. */
export function plainText(md = '', keepCode = false) {
  let s = md.replace(/\r/g, '');
  s = keepCode ? s.replace(/```[\w-]*\n?/g, '') : s.replace(/```[\s\S]*?```/g, ' ');
  return s
    .replace(/^>\s?\[!\w+\]\s*$/gm, '')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*>\s?/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\|?[-:| ]+\|[-:| ]*$/gm, '')
    .replace(/\|/g, ' ')
    .replace(/(\*{1,2}|~~)([^*~]+)\1/g, '$2')
    .replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k: string) => String((site as Record<string, unknown>)[k] ?? ''))
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

/** Absolute URL on this site. */
export const absolute = (path: string) => new URL(path, site.url).href;

/** True while the site still uses the placeholder domain. */
export const isPlaceholder = /^https?:\/\/(www\.)?example\.com\/?$/i.test(site.url);

/** Is this href outside the site? */
export const isExternal = (href: string) => /^https?:\/\//i.test(href) && !href.startsWith(site.url);

/** Fill {{name}} {{email}} {{company}} {{url}} in raw Markdown. */
export const fillTokens = (s = '') =>
  s.replace(/\{\{\s*(name|email|company|url)\s*\}\}/g, (_, k: 'name' | 'email' | 'company' | 'url') => site[k]);

/** HTTP status lines for response examples. */
export const statusText: Record<number, string> = {
  200: 'OK', 201: 'Created', 202: 'Accepted', 204: 'No Content', 400: 'Bad Request', 401: 'Unauthorized',
  403: 'Forbidden', 404: 'Not Found', 409: 'Conflict', 422: 'Unprocessable', 429: 'Too Many Requests', 500: 'Server Error',
};
