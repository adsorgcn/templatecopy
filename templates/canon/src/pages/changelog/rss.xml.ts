import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { site } from '../../site.config';

export async function GET(context: APIContext) {
  const entries = (await getCollection('changelog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  return rss({
    title: `${site.name} — Design-System Changelog`,
    description: site.description,
    site: context.site ?? site.url,
    items: entries.map((entry) => ({
      title: `${entry.data.version}: ${entry.data.title}`,
      description: entry.data.description,
      pubDate: entry.data.date,
      link: `/changelog/${entry.id}/`,
      categories: [entry.data.category, ...entry.data.affectedChapters],
    })),
  });
}
