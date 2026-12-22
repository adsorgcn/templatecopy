import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../../site.config';

export async function GET(context: APIContext) {
  const posts = (await getCollection('journal', (p) => !p.data.draft)).sort(
    (a, b) => +b.data.date - +a.data.date,
  );
  return rss({
    title: `${site.name} — Training & Physiology Journal`,
    description: site.description,
    site: context.site ?? site.url,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/journal/${p.id}/`,
      categories: p.data.tags,
    })),
  });
}
