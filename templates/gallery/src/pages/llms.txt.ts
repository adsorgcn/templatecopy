import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { formatMoney, isoDate } from '../lib/util';

// Plain-text catalogue directory of the kunsthalle & print room for AI assistants (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [exhibitions, works, essays, tiers, legal] = await Promise.all([
    getCollection('exhibitions'),
    getCollection('works'),
    getCollection('essays', (e) => !e.data.draft),
    getCollection('tiers'),
    getCollection('legal'),
  ]);

  const lines = [
    `# ${site.name} — ${site.tagline}`,
    '',
    `> ${site.description}`,
    '',
    '## Kunsthalle & Print Room Directory',
    `- [Home](${url('/')}): Flagship exhibition poster, season programme, interactive Viewing Room & Print Room highlights`,
    `- [Exhibitions](${url('/exhibitions/')}): Current, upcoming and archived exhibitions across Rooms I–IV`,
    `- [Collection & Print Room](${url('/collection/')}): Numbered works on paper with live 5500K/3000K/Darkroom lighting, 1.75m scale & framing selector`,
    `- [Curatorial & Conservation Essays](${url('/essays/')}): Monograph notes on daylight architecture, paper conservation, wall typography and print matrices`,
    `- [Visit & Floor Map](${url('/visit/')}): Timed entry hours, architectural gallery floor map (Rooms I–IV, Print Cabinet, Reading Room, Courtyard) and accessibility`,
    `- [Patron & Collector Circle](${url('/membership/')}): Friend, Print Patron and Benefactor memberships`,
    `- [About](${url('/about/')}): 1928 Basel daylight weaving shed history, curatorial charter and conservation staff`,
    `- [Collector & Press Desk](${url('/contact/')}): Edition reservations, private Print Cabinet appointments and press inquiries`,
    '',
    '## Exhibitions Programme',
    ...exhibitions
      .sort((a, b) => a.data.order - b.data.order)
      .map(
        (ex) =>
          `- [${ex.data.title}](${url(`/exhibitions/${ex.id}/`)}) [${ex.data.status} · ${ex.data.room}, ${isoDate(ex.data.startDate)} to ${isoDate(ex.data.endDate)}]: ${ex.data.summary}`,
      ),
    '',
    '## Numbered Print Editions',
    ...works
      .sort((a, b) => a.data.order - b.data.order)
      .map(
        (w) =>
          `- [${w.data.artist} — ${w.data.title} (${w.data.year})](${url(`/collection/${w.id}/`)}): ${w.data.dimensions}, ${w.data.medium}, Edition ${w.data.editionAvailable}/${w.data.editionTotal} available, ${formatMoney(w.data.price)} (${w.data.accessionNo})`,
      ),
    '',
    '## Patron Circle Tiers',
    ...tiers
      .sort((a, b) => a.data.order - b.data.order)
      .map((t) => `- [${t.data.name} (${formatMoney(t.data.price)} ${t.data.cadence})](${url('/membership/')}): ${t.data.blurb}`),
    '',
    '## Curatorial & Conservation Essays',
    ...essays
      .sort((a, b) => +b.data.date - +a.data.date)
      .map((e) => `- [${e.data.title}](${url(`/essays/${e.id}/`)}): ${e.data.description}`),
    '',
    '## Policies',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
