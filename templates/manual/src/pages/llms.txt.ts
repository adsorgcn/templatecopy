// llms.txt: a map of the manual for AI tools, with links to Markdown twins.
import type { APIRoute } from 'astro';
import { site } from '../site.config';
import { manual, reference, absolute } from '../lib/manual';

export const GET: APIRoute = async () => {
  const { chapters } = await manual();
  const { groups } = await reference();
  const lines = [
    `# ${site.name} ${site.label}`,
    '',
    `> ${site.description}`,
    '',
    `Every doc and endpoint below is plain Markdown. The full text of the manual in one file: ${absolute('/llms-full.txt')}`,
    '',
    ...chapters.flatMap((c) => [
      `## ${c.number} ${c.label}`,
      '',
      ...c.items.map((s) => `- [${s.address} ${s.title}](${absolute(`/docs/${s.entry.id}.md`)}): ${s.description}`),
      '',
    ]),
    '## A API reference',
    '',
    `- [A.0 Overview](${absolute('/api/')}): base URL ${site.api.baseUrl}, authentication, versioning, pagination and errors.`,
    ...groups.flatMap((g) => g.items.map((r) => `- [${r.address} ${r.title}](${absolute(`/api/${r.entry.id}.md`)}): ${r.entry.data.method} ${r.entry.data.path}. ${r.description}`)),
    '',
    '## Other pages',
    '',
    `- [Changelog](${absolute('/changelog/')}): releases with dates and versions.`,
    `- [Status](${absolute('/status/')}): current state of each system and past incidents.`,
    `- [Index A–Z](${absolute('/a-z/')}): alphabetical index of terms, pointing to section addresses.`,
    `- [About](${absolute('/about/')}), [Contact](${absolute('/contact/')}), [Privacy](${absolute('/privacy/')}), [Terms](${absolute('/terms/')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
