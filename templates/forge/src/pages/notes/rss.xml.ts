import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../../site.config';

export async function GET(context: APIContext) {
  const notes = (await getCollection('notes', (n) => !n.data.draft)).sort(
    (a, b) => +b.data.date - +a.data.date,
  );
  return rss({
    title: `${site.name} — DFM Engineering Application Notes`,
    description: site.description,
    site: context.site ?? site.url,
    items: notes.map((n) => ({
      title: `${n.data.docNo}: ${n.data.title}`,
      description: n.data.description,
      pubDate: n.data.date,
      link: `/notes/${n.id}/`,
      categories: [n.data.topic, ...n.data.tags],
    })),
  });
}
