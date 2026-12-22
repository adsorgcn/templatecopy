import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { formatMoney } from '../lib/util';

// Plain-text directory of the athletic club & studio for AI assistants (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [programs, coaches, tiers, journal, legal] = await Promise.all([
    getCollection('programs'),
    getCollection('coaches'),
    getCollection('tiers'),
    getCollection('journal', (p) => !p.data.draft),
    getCollection('legal'),
  ]);

  const lines = [
    `# ${site.name} — ${site.tagline}`,
    '',
    `> ${site.description}`,
    '',
    '## Core Facility Pages',
    `- [Home](${url('/')}): Club overview, live 7-day timetable filter, break-even pass calculator and apparatus blueprints`,
    `- [7-Day Class Schedule](${url('/schedule/')}): 18 weekly coached blocks across Bays A–D plus open-platform hours`,
    `- [Training Programs](${url('/programs/')}): Six 12-week periodized strength, reformer mobility, conditioning and recovery tracks`,
    `- [Coaching Roster](${url('/coaches/')}): Five career coaches with credentials, specialties and max coaching ratios`,
    `- [Memberships & Packs](${url('/memberships/')}): Published drop-in, 10-pack and 4-week membership rates with break-even math`,
    `- [Training Journal](${url('/journal/')}): Long-form essays on eccentric tempo, reformer springs, Zone-2 pacing and contrast recovery`,
    `- [About & Bays](${url('/about/')}): Portland training house footprint, apparatus specs and operating doctrine`,
    `- [Book a Trial & Contact](${url('/contact/')}): $34 trial session reservation and Par-Q movement intake`,
    '',
    '## Training Programs',
    ...programs
      .sort((a, b) => a.data.order - b.data.order)
      .map(
        (p) =>
          `- [${p.data.title}](${url(`/programs/${p.id}/`)}): ${p.data.summary} (${p.data.bay}, ${p.data.ratio} cap, ${p.data.tempoCode})`,
      ),
    '',
    '## Memberships & Class Packs',
    ...tiers
      .sort((a, b) => a.data.order - b.data.order)
      .map((t) => `- [${t.data.name} — ${formatMoney(t.data.price)}](${url('/memberships/')}): ${t.data.blurb}`),
    '',
    '## Coaching Staff',
    ...coaches
      .sort((a, b) => a.data.order - b.data.order)
      .map((c) => `- [${c.data.name} (${c.data.role})](${url(`/coaches/#${c.id}`)}): Max ratio ${c.data.coachingRatio}`),
    '',
    '## Training Journal',
    ...journal
      .sort((a, b) => +b.data.date - +a.data.date)
      .map((j) => `- [${j.data.title}](${url(`/journal/${j.id}/`)}): ${j.data.description}`),
    '',
    '## Policies & Studio Waiver',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
