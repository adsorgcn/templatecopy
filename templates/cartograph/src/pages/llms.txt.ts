import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

export const GET: APIRoute = async () => {
  const items = await getCollection('nodes');
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Routes',
    `- [Home](${site.url}/)`,
    `- [Topology & ADRs](${site.url}/nodes/)`,
    `- [Plans](${site.url}/plans/)`,
    `- [About](${site.url}/about/)`,
    `- [Contact](${site.url}/contact/)`,
    '',
    '## Entries',
    ...items.map((e) => `- [${e.data.title}](${site.url}/nodes/${e.id.replace(/\.json$/, '')}/): ${e.data.summary}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
