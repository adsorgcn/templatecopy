// The Markdown twin of every doc: /docs/<chapter>/<page>.md
import type { APIRoute, GetStaticPaths } from 'astro';
import { manual, absolute, isoDate, fillTokens, type Section } from '../../lib/manual';

export const getStaticPaths: GetStaticPaths = async () => {
  const { flat } = await manual();
  return flat.map((section) => ({ params: { slug: section.entry.id }, props: { section } }));
};

export const GET: APIRoute = (context) => {
  const { section } = context.props as { section: Section };
  const { entry, address, title, description } = section;
  const text = [
    `# ${address} ${title}`,
    '',
    `> ${description}`,
    '',
    `Canonical: ${absolute(section.href)}`,
    `Updated: ${isoDate(entry.data.updated)}`,
    '',
    fillTokens(entry.body ?? '').trim(),
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
