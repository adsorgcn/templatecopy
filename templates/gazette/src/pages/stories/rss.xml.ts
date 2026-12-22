import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { site } from '../../site.config';

export async function GET(context: APIContext) {
  const stories = (await getCollection('stories', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );

  return rss({
    title: `${site.name} — 06:00 UTC Supply-Chain & Financial Wire`,
    description: site.description,
    site: context.site ?? site.url,
    items: stories.map((story) => ({
      title: `[${story.data.deskLabel}] ${story.data.title}`,
      pubDate: story.data.date,
      description: `${story.data.summary} (${story.data.marketDelta.ticker}: ${story.data.marketDelta.value} ${story.data.marketDelta.change})`,
      author: `${story.data.author} (${site.email})`,
      categories: [story.data.deskLabel, story.data.marketDelta.ticker],
      link: `/stories/${story.id}/`,
    })),
    customData: `<language>${site.lang}</language>`,
  });
}
