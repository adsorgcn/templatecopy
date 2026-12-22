import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../../site.config';

export async function GET(context: APIContext) {
  const guides = (await getCollection('guides', (g) => !g.data.draft)).sort(
    (a, b) => +b.data.date - +a.data.date,
  );
  return rss({
    title: `${site.name} · Movement & Care Guides`,
    description: site.description,
    site: context.site ?? site.url,
    items: guides.map((g) => ({
      title: g.data.title,
      description: g.data.description,
      pubDate: g.data.date,
      link: `/guides/${g.id}/`,
      categories: [g.data.bodyArea],
    })),
  });
}
