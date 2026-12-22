import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

export const GET: APIRoute = async () => {
  const origin = site.url.replace(/\/$/, '');
  const world = (await getCollection('world')).sort((a, b) => a.data.order - b.data.order);
  const editions = (await getCollection('editions')).sort((a, b) => a.data.order - b.data.order);
  const posts = (await getCollection('devlog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );

  const lines = [
    `# ${site.name}`,
    `> ${site.tagline}`,
    '',
    `${site.description}`,
    '',
    `- Studio: ${site.studio.legalName} (${site.studio.address})`,
    `- Release Window: ${site.studio.releaseWindow}`,
    `- Platforms: ${site.studio.platforms.join(', ')}`,
    `- Contact: ${site.email}`,
    '',
    '## Core Pages',
    `- [Home](${origin}/)`,
    `- [World Field-Guide & Alibi Switcher](${origin}/world/)`,
    `- [Editions & System Requirements](${origin}/editions/)`,
    `- [Journalist Press Kit](${origin}/press/)`,
    `- [Engineering Devlog](${origin}/devlog/)`,
    `- [Frequently Asked Questions](${origin}/faq/)`,
    `- [About ${site.studio.shortName}](${origin}/about/)`,
    `- [Contact & Dispatch Desk](${origin}/contact/)`,
    '',
    '## Editions',
    ...editions.map(
      (e) => `- ${e.data.name} (${site.payments.symbol}${e.data.price} ${site.payments.currency}): ${e.data.subtitle}`,
    ),
    '',
    '## Station No. 4 World Dossier',
    ...world.map(
      (w) => `- [${w.data.code}] ${w.data.title} (${w.data.category}): ${w.data.summary}`,
    ),
    '',
    '## Engineering Devlog Dispatches',
    ...posts.map(
      (p) => `- [${p.data.title}](${origin}/devlog/${p.id}/): ${p.data.description}`,
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
