import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../../site.config';

export async function GET(context: APIContext) {
  const briefings = (await getCollection('briefings', (b) => !b.data.draft)).sort(
    (a, b) => +b.data.date - +a.data.date,
  );
  return rss({
    title: `${site.name} — Client Briefings & Legal / Tax Memoranda`,
    description: site.description,
    site: context.site ?? site.url,
    items: briefings.map((b) => ({
      title: `${b.data.docketNo} · ${b.data.title}`,
      description: b.data.description,
      pubDate: b.data.date,
      link: `/briefings/${b.id}/`,
      categories: b.data.tags,
    })),
  });
}
