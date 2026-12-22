import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { site } from '../../site.config';

export async function GET(context: APIContext) {
  const posts = (await getCollection('journal', (p) => !p.data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
  return rss({
    title: `${site.name} — Tide & Field Journal`,
    description: site.description,
    site: context.site ?? site.url,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/journal/${p.id}/`,
      author: `${site.email} (${p.data.author})`,
    })),
    customData: `<language>${site.lang}</language>`,
  });
}
