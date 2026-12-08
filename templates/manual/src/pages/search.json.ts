// The search index used by Ctrl+K, written at build time.
import type { APIRoute } from 'astro';
import { getCollection, render, type CollectionEntry } from 'astro:content';
import { site } from '../site.config';
import { manual, reference, changelog, plainText } from '../lib/manual';

const headingsOf = async (entry: CollectionEntry<'docs'> | CollectionEntry<'api'>) =>
  (await render(entry)).headings.filter((h) => h.depth === 2 || h.depth === 3).map((h) => [h.text, h.slug, h.depth] as [string, string, number]);

export const GET: APIRoute = async () => {
  const { flat } = await manual();
  const { flat: endpoints } = await reference();
  const logs = await changelog();
  const pages = await getCollection('pages');
  const suggested = new Set<string>(site.home.quickstart);

  const items = [
    ...(await Promise.all(flat.map(async (s) => ({
      t: s.title, d: s.description, u: s.href, a: s.address, k: s.chapter.label,
      h: await headingsOf(s.entry), x: plainText(s.entry.body).slice(0, 6000), ...(suggested.has(s.entry.id) ? { s: 1 } : {}),
    })))),
    { t: 'API reference', d: `Base URL, authentication, versioning, pagination and the list of endpoints.`, u: '/api/', a: 'A.0', k: 'API', h: [], x: '', s: 1 },
    ...(await Promise.all(endpoints.map(async (r) => ({
      t: r.title, d: r.description, u: r.href, a: r.address, k: `API · ${r.entry.data.method}`,
      h: await headingsOf(r.entry), x: `${r.entry.data.method} ${r.entry.data.path} ${r.entry.data.params.map((p) => `${p.name} ${p.description}`).join(' ')} ${plainText(r.entry.body)}`.slice(0, 4000),
    })))),
    ...logs.map((c) => ({
      t: c.data.title, d: c.data.summary, u: `/changelog/#v${c.data.version}`, a: `v${c.data.version}`, k: 'Changelog', h: [], x: plainText(c.body).slice(0, 1500),
    })),
    { t: 'Status', d: 'Current state of each system and the record of past incidents.', u: '/status/', a: 'S', k: 'Page', h: [], x: '' },
    { t: 'Index A–Z', d: 'Alphabetical index of terms with section addresses.', u: '/a-z/', a: 'I', k: 'Page', h: [], x: '' },
    ...pages.map((p) => ({ t: p.data.title, d: p.data.description, u: `/${p.id}/`, a: '§', k: 'Page', h: [], x: plainText(p.body).slice(0, 1500) })),
  ];
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
