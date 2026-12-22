import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../../site.config';

export async function GET(context: APIContext) {
  const reports = await getCollection('reports', (r) => !r.data.draft);
  const sorted = [...reports].sort((a, b) => +b.data.date - +a.data.date);

  return rss({
    title: `${site.name} Lab Reports`,
    description: site.description,
    site: context.site ?? site.url,
    items: sorted.map((r) => ({
      title: r.data.title,
      description: r.data.description,
      pubDate: r.data.date,
      link: `/reports/${r.id}/`,
    })),
  });
}
