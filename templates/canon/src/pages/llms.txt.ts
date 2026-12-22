import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

export const GET: APIRoute = async () => {
  const tokens = (await getCollection('tokens')).sort((a, b) => a.data.order - b.data.order);
  const releases = (await getCollection('changelog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  const base = site.url.replace(/\/$/, '');
  const lines = [
    `# ${site.name}`,
    `> ${site.tagline}`,
    '',
    `Maintained by: ${site.company.legalName}`,
    `Edition: ${site.company.edition} (${site.statusBadge.version})`,
    `Contact: ${site.email}`,
    '',
    '## Core Manual Chapters',
    `- [Overview & Governance Lab](${base}/): Pairwise WCAG 2.1 contrast checker, 1.5x logo calipers, and 1-click token exporter.`,
    `- [01 · Logo & Clear Space](${base}/logo/): Compass-Arrow construction grid, 16px micro-beacon rules, and prohibited misuse specimens.`,
    `- [02 · Color & MT-Coat Tokens](${base}/color/): Dark exhibition palette, MT-Coat 00–09 finishes, and mandatory #101215 dark ink on Saffron.`,
    `- [03 · Wayfinding Typography](${base}/typography/): Fraunces display serif, Inter disambiguated station blades, and JetBrains Mono tabular numerals.`,
    `- [04 · Grid, Proportion & Motion](${base}/grid-and-motion/): ISO fare pass tactile notch blueprint, railcar beltline, and calm reduced-motion curves.`,
    `- [05 · Editorial & Operational Voice](${base}/voice/): Action-first concourse phrasing, calm disruption alerts, and step-free terminology.`,
    `- [06 · Press Kits & Commercial Licenses](${base}/downloads/): Open SVG/W3C/Tailwind kits and commercial CAD/UI/OEM license tiers.`,
    '',
    '## Canonical Color Tokens',
    ...tokens.map(
      (t) => `- ${t.data.name} (${t.data.coatCode}): \`${t.data.hex}\` / \`var(${t.data.cssVar})\` — ${t.data.role}`,
    ),
    '',
    '## Recent Specification Releases',
    ...releases.map(
      (r) =>
        `- [${r.data.version}: ${r.data.title}](${base}/changelog/${r.id}/) (${r.data.date.toISOString().slice(0, 10)})`,
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
