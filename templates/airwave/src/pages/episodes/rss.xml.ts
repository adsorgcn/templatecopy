import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../../site.config';
import { epCode, absolute } from '../../lib/util';

export async function GET(context: APIContext) {
  const episodes = (await getCollection('episodes', (e) => !e.data.draft)).sort(
    (a, b) => b.data.episodeNumber - a.data.episodeNumber,
  );

  return rss({
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    site: context.site ?? site.url,
    xmlns: {
      itunes: 'http://www.itunes.com/dtds/podcast-1.0.dtd',
    },
    customData: [
      `<language>${site.lang}</language>`,
      `<itunes:author>${site.company.legalName}</itunes:author>`,
      `<itunes:explicit>false</itunes:explicit>`,
    ].join(''),
    items: episodes.map((ep) => {
      const audio = ep.data.audioUrl.trim();
      const audioHref = audio ? (audio.startsWith('http') ? audio : absolute(audio)) : '';
      return {
        title: `${epCode(ep.data.episodeNumber)}: ${ep.data.title}`,
        description: ep.data.description,
        pubDate: ep.data.date,
        link: `/episodes/${ep.id}/`,
        categories: [ep.data.series],
        customData: [
          `<itunes:duration>${ep.data.duration}</itunes:duration>`,
          `<itunes:episode>${ep.data.episodeNumber}</itunes:episode>`,
          `<itunes:season>${ep.data.season}</itunes:season>`,
        ].join(''),
        ...(audioHref
          ? {
              enclosure: {
                url: audioHref,
                length: 0,
                type: audioHref.endsWith('.m4a') ? 'audio/mp4' : 'audio/mpeg',
              },
            }
          : {}),
      };
    }),
  });
}
