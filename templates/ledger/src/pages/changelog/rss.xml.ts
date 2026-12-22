import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../../site.config';

export async function GET(context: APIContext) {
  const notes = (await getCollection('changelog')).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: `${site.name} changelog`,
    description: `Release notes and API updates from ${site.name}.`,
    site: context.site ?? site.url,
    items: notes.map((n) => ({
      title: `v${n.data.version}: ${n.data.title}`,
      description: n.data.summary,
      pubDate: n.data.date,
      link: `/changelog/${n.id}/`,
      categories: n.data.kinds,
    })),
  });
}
