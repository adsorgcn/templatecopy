// The Markdown twin of every endpoint: /api/<endpoint>.md
import type { APIRoute, GetStaticPaths } from 'astro';
import { site } from '../../site.config';
import { reference, absolute, statusText, fillTokens, type Reference } from '../../lib/manual';

export const getStaticPaths: GetStaticPaths = async () => {
  const { flat } = await reference();
  return flat.map((ref) => ({ params: { slug: ref.entry.id }, props: { ref } }));
};

export const GET: APIRoute = (context) => {
  const { ref } = context.props as { ref: Reference };
  const d = ref.entry.data;
  const rows = d.params.map((p) => `| \`${p.name}\` | ${p.in} | ${p.type} | ${p.required ? 'yes' : 'no'} | ${p.description} |`);
  const text = [
    `# ${ref.address} ${d.title}`,
    '',
    `\`${d.method} ${site.api.baseUrl}${d.path}\``,
    '',
    `> ${d.description}`,
    '',
    `Canonical: ${absolute(ref.href)}`,
    '',
    ...(rows.length ? ['## Parameters', '', '| Name | In | Type | Required | Description |', '| --- | --- | --- | --- | --- |', ...rows, ''] : []),
    '## Request',
    '',
    ...d.samples.flatMap((s) => [`${s.label}:`, '', '```' + s.lang, s.code.trim(), '```', '']),
    `## Response — ${d.response.status} ${statusText[d.response.status] ?? ''}`.trim(),
    '',
    '```json',
    d.response.body.trim(),
    '```',
    '',
    fillTokens(ref.entry.body ?? '').trim(),
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
