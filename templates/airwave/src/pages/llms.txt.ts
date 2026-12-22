import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { epCode } from '../lib/util';

// Plain-text index of episodes, series and policies for AI assistants (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [episodes, series, hosts, legal] = await Promise.all([
    getCollection('episodes', (e) => !e.data.draft),
    getCollection('series'),
    getCollection('hosts'),
    getCollection('legal'),
  ]);

  const sortedEps = episodes.sort((a, b) => b.data.episodeNumber - a.data.episodeNumber);
  const sortedSeries = series.sort((a, b) => a.data.position - b.data.position);
  const sortedHosts = hosts.sort((a, b) => a.data.order - b.data.order);

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Main pages',
    `- [Home](${url('/')}): featured broadcast console deck, latest episodes, series formats and weekly timetable`,
    `- [Episodes](${url('/episodes/')}): searchable archive of all episodes with chapters, show notes and full transcripts`,
    `- [RSS Audio Feed](${url('/episodes/rss.xml')}): direct podcast syndication XML feed`,
    `- [Weekly Schedule](${url('/schedule/')}): live stream and release timetable across UTC zones`,
    `- [Nightband Club Membership](${url('/membership/')}): listener support tiers, ad-free private RSS feed and FAQ`,
    `- [Sponsor Prospectus](${url('/sponsors/')}): host-read underwriting slots, media metrics and sample script`,
    `- [About & Studio Signal Chain](${url('/about/')}): hosts, engineering philosophy and Room 3B schematic`,
    `- [Contact Desk](${url('/contact/')}): guest pitches, listener voicemail notes and sponsor inquiries`,
    '',
    '## Series formats',
    ...sortedSeries.map((s) => `- **${s.data.title}** (${s.data.cadence}, ${s.data.typicalLength}): ${s.data.summary}`),
    '',
    '## Episodes',
    ...sortedEps.map(
      (ep) =>
        `- [${epCode(ep.data.episodeNumber)} — ${ep.data.title}](${url(`/episodes/${ep.id}/`)}) (${ep.data.duration}): ${ep.data.description}`,
    ),
    '',
    '## Hosts & producers',
    ...sortedHosts.map((h) => `- **${h.data.name}** (${h.data.role}): ${h.data.bio}`),
    '',
    '## Legal policies',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
