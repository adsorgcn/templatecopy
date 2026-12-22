import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

export const GET: APIRoute = async () => {
  const programs = (await getCollection('programs')).sort((a, b) => a.data.order - b.data.order);
  const monographs = (await getCollection('research', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
  const origin = site.url.replace(/\/$/, '');

  const lines: string[] = [
    `# ${site.name} (${site.company.legalName})`,
    `> ${site.tagline}`,
    '',
    site.description,
    '',
    `- Campus: ${site.company.address}`,
    `- Hours: ${site.company.hours}`,
    `- Registrar: ${site.email}`,
    '',
    '## Academic Degree & Executive Programs',
    ...programs.map(
      (p) =>
        `- [${p.data.title} (${p.data.ects} ECTS)](${origin}/programs/${p.id}/): ${p.data.summary}`,
    ),
    '',
    '## Open Technical Monographs (CC BY 4.0)',
    ...monographs.map(
      (m) =>
        `- [${m.data.monographNo} — ${m.data.title}](${origin}/research/${m.id}/): DOI ${m.data.doi}. ${m.data.abstract}`,
    ),
    '',
    '## Key Institutional Pages',
    `- [Admissions & Net-Tuition Calculator](${origin}/admissions/)`,
    `- [Faculty Directory](${origin}/faculty/)`,
    `- [Public Colloquia & Defenses](${origin}/events/)`,
    `- [About the Institute](${origin}/about/)`,
    `- [Contact Registrar](${origin}/contact/)`,
    `- [Monograph RSS Feed](${origin}/research/rss.xml)`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
