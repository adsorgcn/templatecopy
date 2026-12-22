import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

export const GET: APIRoute = async () => {
  const origin = site.url.replace(/\/$/, '');
  const stories = (await getCollection('stories', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
  const tiers = (await getCollection('tiers')).sort((a, b) => a.data.order - b.data.order);

  const lines: string[] = [
    `# ${site.name}`,
    `> ${site.tagline}`,
    '',
    site.description,
    '',
    `- Publisher: ${site.company.legalName} (${site.company.issn})`,
    `- Filing Schedule: ${site.company.filingCutoff}`,
    `- Contact: ${site.email}`,
    `- RSS Feed: ${origin}/stories/rss.xml`,
    '',
    '## Sector Desks',
    ...site.desks.map(
      (d) => `- [${d.label}](${origin}/desks/${d.id}/): ${d.description} (Editor: ${d.editor})`,
    ),
    '',
    '## Editions & Subscriptions',
    `- [06:00 UTC Morning Briefings](${origin}/briefings/): Archive of recent daily editions.`,
    ...tiers.map(
      (t) =>
        `- [${t.data.name}](${origin}/subscribe/): ${site.payments.symbol}${t.data.annualMonthlyPrice}/mo annual (${t.data.seatsLabel}) — ${t.data.blurb}`,
    ),
    `- [Sponsor Media Kit](${origin}/advertise/): Plain-text 06:00 UTC underwriting specifications.`,
    '',
    '## Recent Filed Dispatches',
    ...stories.map(
      (s) =>
        `- [${s.data.title}](${origin}/stories/${s.id}/) [${s.data.deskLabel} · ${s.data.marketDelta.ticker} ${s.data.marketDelta.value} ${s.data.marketDelta.change}]: ${s.data.summary}`,
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
