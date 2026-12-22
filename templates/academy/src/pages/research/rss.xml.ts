import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../../site.config';

export async function GET(context: APIContext) {
  const monographs = (await getCollection('research', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );

  return rss({
    title: `${site.name} — Open Technical Monographs`,
    description: site.description,
    site: context.site ?? site.url,
    items: monographs.map((entry) => ({
      title: `${entry.data.monographNo}: ${entry.data.title}`,
      pubDate: entry.data.date,
      description: entry.data.abstract,
      author: entry.data.authors.join(', '),
      link: `/research/${entry.id}/`,
    })),
    customData: `<language>${site.lang}</language>`,
  });
}
