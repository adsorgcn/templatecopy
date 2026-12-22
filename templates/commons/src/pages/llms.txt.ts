import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

export const GET: APIRoute = async () => {
  const origin = site.url.replace(/\/$/, '');
  const projects = (await getCollection('projects')).sort(
    (a, b) => a.data.order - b.data.order,
  );
  const dispatches = (
    await getCollection('dispatches', ({ data }) => !data.draft)
  ).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const lines = [
    `# ${site.name}`,
    `> ${site.tagline}`,
    '',
    `${site.description}`,
    '',
    `- Legal Entity: ${site.organization.legalName} (${site.organization.charterCode})`,
    `- Catchments: ${site.organization.basins.join(', ')}`,
    `- Audited Allocation Lock: ${site.allocation.fieldPct}% Field Works / ${site.allocation.sensorPct}% Open Water Sensors / ${site.allocation.opsPct}% Audit & Ops`,
    `- Data License: ${site.organization.dataLicense}`,
    '',
    '## Core Pages',
    `- [Home](${origin}/)`,
    `- [Active Basin Projects](${origin}/projects/)`,
    `- [Open Financial Ledger & Governance](${origin}/transparency/)`,
    `- [Donate & Penny-for-Penny Impact Splitter](${origin}/donate/)`,
    `- [Volunteer Workdays & Public Assembly](${origin}/events/)`,
    `- [Field Dispatches](${origin}/dispatches/)`,
    `- [About the Trust](${origin}/about/)`,
    `- [Contact & Grant Desk](${origin}/contact/)`,
    '',
    '## Active Grants',
    ...projects.map(
      (p) =>
        `- [${p.data.code}: ${p.data.title}](${origin}/projects/${p.id}/): ${p.data.summary}`,
    ),
    '',
    '## Recent Hydrological Dispatches',
    ...dispatches.map(
      (d) => `- [${d.data.issueCode}: ${d.data.title}](${origin}/dispatches/${d.id}/)`,
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
