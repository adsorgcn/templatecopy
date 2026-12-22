import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../../site.config';

export async function GET(context: APIContext) {
  const notes = (await getCollection('research', (p) => !p.data.draft)).sort(
    (a, b) => +b.data.date - +a.data.date,
  );
  return rss({
    title: `${site.name} cryptography research`,
    description: site.description,
    site: context.site ?? site.url,
    items: notes.map((p) => ({
      title: `${p.data.paperId}: ${p.data.title}`,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/research/${p.id}/`,
      categories: p.data.tags,
    })),
  });
}
