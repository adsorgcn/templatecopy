import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../../site.config';

export async function GET(context: APIContext) {
  const items = (await getCollection('changelog')).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: `${site.name} changelog`,
    description: `Platform releases and sub-processor governance updates for ${site.name}.`,
    site: context.site ?? site.url,
    items: items.map((c) => ({
      title: `v${c.data.version}: ${c.data.title}`,
      description: c.data.summary,
      pubDate: c.data.date,
      link: `/changelog/${c.id}/`,
      categories: c.data.kinds,
    })),
  });
}
