import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { formatMoney } from '../lib/util';

// Plain-text architectural directory of the workshop for AI assistants (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [projects, materials, packages, journal, legal] = await Promise.all([
    getCollection('projects'),
    getCollection('materials'),
    getCollection('packages'),
    getCollection('journal', (p) => !p.data.draft),
    getCollection('legal'),
  ]);

  const lines = [
    `# ${site.name} — ${site.tagline}`,
    '',
    `> ${site.description}`,
    '',
    '## Core Monograph Sheets',
    `- [Home](${url('/')}): Workshop overview, interactive Strip-Out vs Completed Elevation Scrubber, material swatches and Renovation Estimator`,
    `- [Completed Projects](${url('/projects/')}): Six residential kitchen, glazed oak extension, library joinery and dry-stone courtyard commissions`,
    `- [Craft & Materials](${url('/craft/')}): Eight numbered timber, limestone, sandstone, NHL 2 lime plaster and sand-cast brass swatches`,
    `- [Process & Contract](${url('/process/')}): Five-stage build schedule from Measured Survey through 12-Month Snagging Inspection`,
    `- [Renovation Estimator](${url('/estimator/')}): Interactive 8–120 m² budget & timeline estimator and paid On-Site Measured Survey Pack`,
    `- [Workshop Journal](${url('/journal/')}): Technical notebooks on kiln moisture, lime mortar breathability, kitchen ergonomics and courtyard falls`,
    `- [About](${url('/about/')}): Stroudwater Millrace Timber Yard, workshop covenants and senior craftspeople`,
    `- [Contact & Survey Intake](${url('/contact/')}): Book a Measured Survey or submit architectural tender drawings`,
    '',
    '## Pre-Contract Survey & Swatch Packages',
    ...packages
      .sort((a, b) => a.data.order - b.data.order)
      .map((p) => `- [${p.data.name} (${formatMoney(p.data.price)})](${url('/estimator/#survey-package')}): ${p.data.summary}`),
    '',
    '## Completed Commissions',
    ...projects
      .sort((a, b) => a.data.order - b.data.order)
      .map(
        (p) =>
          `- [${p.data.property} — ${p.data.title}](${url(`/projects/${p.id}/`)}): ${p.data.summary} (${p.data.areaSqm} m², ${p.data.buildWeeks} wks)`,
      ),
    '',
    '## Numbered Workshop Swatches',
    ...materials
      .sort((a, b) => a.data.position - b.data.position)
      .map((m) => `- [${m.data.code} ${m.data.name}](${url('/craft/')}): ${m.data.moistureOrDensity} — ${m.data.finish}`),
    '',
    '## Workshop Notebooks',
    ...journal
      .sort((a, b) => +b.data.date - +a.data.date)
      .map((j) => `- [${j.data.title}](${url(`/journal/${j.id}/`)}): ${j.data.description}`),
    '',
    '## Legal & Contractual Policies',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
