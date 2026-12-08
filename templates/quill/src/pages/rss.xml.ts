// The RSS feed of essays: /rss.xml
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '../site.config';
import { allPosts, directory } from '../lib/content';

export async function GET(context: APIContext) {
  const posts = await allPosts();
  const dir = await directory();
  return rss({
    title: site.name,
    description: site.description,
    site: context.site ?? site.url,
    items: posts.map((essay) => ({
      title: essay.data.title,
      description: essay.data.dek,
      pubDate: essay.data.published,
      link: `/posts/${essay.id}/`,
      author: `${site.email} (${dir.author(essay.data.author.id)?.data.name ?? site.name})`,
      categories: [dir.topic(essay.data.topic.id)?.data.name ?? ''].filter(Boolean),
      content: essay.rendered?.html?.replaceAll('<!--ad-break-->', ''),
    })),
    customData: `<language>${site.lang}</language>`,
  });
}
