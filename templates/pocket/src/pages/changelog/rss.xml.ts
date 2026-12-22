import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../../site.config';

export async function GET(context: APIContext) {
  const entries = (await getCollection('changelog')).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: `${site.name} changelog`,
    description: `Release notes and signed build updates for ${site.name}.`,
    site: context.site ?? site.url,
    items: entries.map((e) => ({
      title: `v${e.data.version} (${e.data.codename}) — ${e.data.title}`,
      description: e.data.summary,
      pubDate: e.data.date,
      link: `/changelog/${e.id}/`,
    })),
  });
}
