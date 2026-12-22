import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

// Plain-text chambers folio directory for AI assistants (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [practices, partners, results, briefings, fees, legal] = await Promise.all([
    getCollection('practices'),
    getCollection('partners'),
    getCollection('results'),
    getCollection('briefings', (b) => !b.data.draft),
    getCollection('fees'),
    getCollection('legal'),
  ]);

  const lines = [
    `# ${site.name} (${site.company.legalName}) — ${site.tagline}`,
    '',
    `> ${site.description}`,
    '',
    '## Core Chambers Folios',
    `- [Home](${url('/')}): Chambers overview, Interactive Matter Triage & Fixed-Fee Scope Dossier, practice groups and representative results`,
    `- [Practice Groups](${url('/practices/')}): Six commercial legal, international tax and statutory accounting practices`,
    `- [Partners & Admissions](${url('/partners/')}): Named chambers partners in London and Toronto, jurisdictional admissions and working languages`,
    `- [Representative Results](${url('/results/')}): Anonymized corporate, tax, IP and arbitration mandates with measured outcomes`,
    `- [Fixed-Fee Schedules & Retainers](${url('/fees/')}): Phase I diagnostic memoranda, capped execution stages and outside general/tax counsel retainers`,
    `- [Conflict Check & Consultation Desk](${url('/consult/')}): 24-hour conflict screening and paid partner consultation intake`,
    `- [Client Briefings](${url('/briefings/')}): Legal, treaty-tax and arbitration memoranda`,
    `- [About the Chambers](${url('/about/')}): Governance structure, billing philosophy and London & Toronto chambers`,
    `- [General Correspondence](${url('/contact/')}): Direct chambers desks and office coordinates`,
    '',
    '## Practice Groups',
    ...practices
      .sort((a, b) => a.data.order - b.data.order)
      .map(
        (p) =>
          `- [${p.data.code} ${p.data.title}](${url(`/practices/${p.id}/`)}): ${p.data.summary} (Phase I: ${p.data.phaseOneFee}; Execution: ${p.data.executionBand})`,
      ),
    '',
    '## Chambers Partners',
    ...partners
      .sort((a, b) => a.data.order - b.data.order)
      .map(
        (p) =>
          `- [${p.data.name}](${url(`/partners/${p.id}/`)}): ${p.data.role} (${p.data.chambers} · Languages: ${p.data.languages.join(', ')})`,
      ),
    '',
    '## Fixed-Fee & Retainer Schedules',
    ...fees
      .sort((a, b) => a.data.order - b.data.order)
      .map((f) => `- [${f.data.name} (${f.data.priceDisplay} ${f.data.unit})](${url('/fees/')}): ${f.data.blurb}`),
    '',
    '## Anonymized Representative Results',
    ...results
      .sort((a, b) => a.data.order - b.data.order)
      .map((r) => `- [${r.data.docketNo} — ${r.data.title}](${url('/results/')}): ${r.data.outcome}`),
    '',
    '## Client Briefings & Memoranda',
    ...briefings
      .sort((a, b) => +b.data.date - +a.data.date)
      .map((b) => `- [${b.data.docketNo} ${b.data.title}](${url(`/briefings/${b.id}/`)}): ${b.data.description}`),
    '',
    '## Governance & Non-Reliance Policies',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
