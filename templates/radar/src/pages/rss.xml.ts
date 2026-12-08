import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '../site.config';
import { getPosts } from '../lib/data';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: `${site.name} field notes`,
    description: site.description,
    site: context.site ?? site.url,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.published,
      link: `/blog/${p.id}/`,
      categories: [p.data.kicker],
    })),
    customData: `<language>${site.lang}</language>`,
  });
}
