// llms-full.txt: the whole manual as one Markdown file.
import type { APIRoute } from 'astro';
import { site } from '../site.config';
import { manual, reference, absolute, fillTokens } from '../lib/manual';

export const GET: APIRoute = async () => {
  const { flat } = await manual();
  const { flat: endpoints } = await reference();
  const parts = [
    `# ${site.name} ${site.label} — full text`,
    '',
    `> ${site.description}`,
    '',
    ...flat.map((s) => [`---`, '', `# ${s.address} ${s.title}`, '', `Source: ${absolute(s.href)}`, '', fillTokens(s.entry.body ?? '').trim(), ''].join('\n')),
    ...endpoints.map((r) => {
      const d = r.entry.data;
      return [`---`, '', `# ${r.address} ${d.title}`, '', `\`${d.method} ${site.api.baseUrl}${d.path}\``, '', d.description, '', `Source: ${absolute(r.href)}`, '', fillTokens(r.entry.body ?? '').trim(), ''].join('\n');
    }),
  ];
  return new Response(parts.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
