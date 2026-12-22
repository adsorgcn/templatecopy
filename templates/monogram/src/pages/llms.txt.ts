import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

export const GET: APIRoute = async () => {
  const base = site.url.replace(/\/$/, '');
  const works = (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);
  const notes = (await getCollection('notes', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  const lines: string[] = [
    `# ${site.name}`,
    `> ${site.tagline}`,
    '',
    site.description,
    '',
    `- Principal: ${site.principal.name} (${site.principal.title})`,
    `- Legal Entity: ${site.company.legalName}`,
    `- Location & Timezone: ${site.principal.location} (${site.principal.timezoneLabel})`,
    `- Availability: ${site.availability.badge} — ${site.availability.note}`,
    `- Contact: ${site.email}`,
    '',
    '## Core Index Pages',
    `- [Home Dossier](${base}/)`,
    `- [Selected Work (2021–2026)](${base}/work/)`,
    `- [Essay Notebook](${base}/notes/)`,
    `- [Advisory Formats & UTC Overlap](${base}/advisory/)`,
    `- [Curriculum Vitae](${base}/cv/)`,
    `- [Living /Now Ledger](${base}/now/)`,
    `- [About & Operating Method](${base}/about/)`,
    `- [Contact & Brief](${base}/contact/)`,
    '',
    '## Advisory Formats',
    ...site.advisoryFormats.map(
      (f) => `- **${f.name}** (${f.priceLabel}, ${f.cadence}): ${f.summary}`,
    ),
    '',
    '## Selected Principal Work',
    ...works.map(
      (w) =>
        `- [${w.data.clientSystem} (${w.data.year})](${base}/work/${w.id}/): ${w.data.title} — ${w.data.outcomeMetric}`,
    ),
    '',
    '## Essay Notebook',
    ...notes.map(
      (n) => `- [${n.data.title}](${base}/notes/${n.id}/): ${n.data.description}`,
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
