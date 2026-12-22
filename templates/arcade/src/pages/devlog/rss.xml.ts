import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../../site.config';

export async function GET(context: APIContext) {
  const rawPosts = await getCollection('devlog', ({ data }) => !data.draft);
  const posts = rawPosts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  return rss({
    title: `${site.name} — Engineering & Art Devlog`,
    description: site.description,
    site: context.site ?? site.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/devlog/${post.id}/`,
      categories: post.data.tags,
    })),
  });
}
