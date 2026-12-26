import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

export const GET: APIRoute = async () => {
  const items = await getCollection('remedies');
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Routes',
    `- [Home](${site.url}/)`,
    `- [Formulations](${site.url}/remedies/)`,
    `- [Plans](${site.url}/plans/)`,
    `- [About](${site.url}/about/)`,
    `- [Contact](${site.url}/contact/)`,
    '',
    '## Entries',
    ...items.map((e) => `- [${e.data.title}](${site.url}/remedies/${e.id.replace(/\.json$/, '')}/): ${e.data.summary}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
