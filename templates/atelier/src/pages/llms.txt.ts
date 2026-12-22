import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

// Plain-text architectural directory of the studio for AI assistants (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [work, services, journal, plans, legal] = await Promise.all([
    getCollection('work'),
    getCollection('services'),
    getCollection('journal', (p) => !p.data.draft),
    getCollection('plans'),
    getCollection('legal'),
  ]);

  const lines = [
    `# ${site.name} — ${site.tagline}`,
    '',
    `> ${site.description}`,
    '',
    '## Core Ledger Pages',
    `- [Home](${url('/')}): Studio overview, interactive Redline Loupe proof board, capabilities and Live Scope Caliper`,
    `- [Selected Work](${url('/work/')}): Verified client case studies with before-and-after architectural redlines`,
    `- [Services](${url('/services/')}): Capabilities, week-by-week delivery cadences and typical fee bands`,
    `- [Pricing & Retainers](${url('/pricing/')}): Productized audit, fixed-scope sprints, monthly retainers and comparison matrix`,
    `- [Journal](${url('/journal/')}): Essays on design systems, conversion engineering, fixed-fee scoping and speed budgets`,
    `- [About](${url('/about/')}): Studio principles, Zurich & Montreal studios and founding principals`,
    `- [Contact & Project Intake](${url('/contact/')}): Structured project brief intake`,
    '',
    '## Capabilities',
    ...services
      .sort((a, b) => a.data.order - b.data.order)
      .map((s) => `- [${s.data.title}](${url(`/services/${s.id}/`)}): ${s.data.summary} (${s.data.feeBand}, ${s.data.duration})`),
    '',
    '## Engagement Models',
    ...plans
      .sort((a, b) => a.data.order - b.data.order)
      .map((p) => `- [${p.data.name}](${url('/pricing/')}): ${p.data.blurb}`),
    '',
    '## Case Studies',
    ...work
      .sort((a, b) => a.data.order - b.data.order)
      .map((w) => `- [${w.data.client} — ${w.data.title}](${url(`/work/${w.id}/`)}): ${w.data.summary}`),
    '',
    '## Engineering Journal',
    ...journal
      .sort((a, b) => +b.data.date - +a.data.date)
      .map((j) => `- [${j.data.title}](${url(`/journal/${j.id}/`)}): ${j.data.description}`),
    '',
    '## Legal & Policies',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
