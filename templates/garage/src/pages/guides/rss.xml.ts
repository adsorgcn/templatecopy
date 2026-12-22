import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../../site.config';

export async function GET(context: APIContext) {
  const bulletins = (await getCollection('guides', (g) => !g.data.draft)).sort(
    (a, b) => +b.data.date - +a.data.date,
  );
  return rss({
    title: `${site.name} — Owner Maintenance & Inspection Bulletins`,
    description: site.description,
    site: context.site ?? site.url,
    items: bulletins.map((b) => ({
      title: `${b.data.bulletinNo}: ${b.data.title}`,
      description: b.data.description,
      pubDate: b.data.date,
      link: `/guides/${b.id}/`,
      categories: [b.data.category],
    })),
  });
}
