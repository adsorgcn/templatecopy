import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../../site.config';

export async function GET(context: APIContext) {
  const releases = (await getCollection('releases')).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: `${site.name} binary releases`,
    description: `Release notes, SHA-256 digests and performance benchmarks for ${site.name}.`,
    site: context.site ?? site.url,
    items: releases.map((r) => ({
      title: `v${r.data.version} — ${r.data.title}`,
      description: r.data.summary,
      pubDate: r.data.date,
      link: `/releases/${r.id}/`,
      categories: [r.data.channel, r.data.breaking ? 'breaking' : 'compatible'],
    })),
  });
}
