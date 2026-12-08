// RSS feed of releases: /changelog/rss.xml
import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { site } from '../../site.config';
import { changelog, plainText } from '../../lib/manual';

export const GET: APIRoute = async (context) => {
  const entries = await changelog();
  return rss({
    title: `${site.name} changelog`,
    description: `Releases of ${site.name}: features, improvements, fixes and deprecations.`,
    site: context.site ?? site.url,
    items: entries.map((e) => ({
      title: `v${e.data.version}: ${e.data.title}`,
      pubDate: e.data.date,
      description: `${e.data.summary}\n\n${plainText(e.body)}`,
      link: `/changelog/#v${e.data.version}`,
      categories: e.data.tags,
    })),
    customData: `<language>${site.lang}</language>`,
  });
};
