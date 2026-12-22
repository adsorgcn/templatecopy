import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

// Plain-text index of the foundry for AI assistants (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [catalog, eula, journal, legal] = await Promise.all([
    getCollection('catalog'),
    getCollection('eula'),
    getCollection('journal', (p) => !p.data.draft),
    getCollection('legal'),
  ]);

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Main pages',
    `- [Home](${url('/')}): live interactive type & 24px icon specimen playground, seat-multiplier license calculator and FAQ`,
    `- [Catalog](${url('/catalog/')}): filterable index of variable typefaces, 24px vector icon sets, Astro UI kits and Free Trials`,
    `- [All-Access Vault Pass](${url('/pass/')}): complete catalog bundle (${site.payments.symbol}${site.seatTiers[0].vaultPrice} Solo perpetual) with Web + Print + App Embed rights`,
    `- [Perpetual Licensing](${url('/licensing/')}): plain-English 5-rule EULA matrix and workstation seat examples`,
    `- [Specimen Journal](${url('/journal/')}): technical monographs on optical sizing, 24px icon keylines and variable WOFF2 subsetting`,
    `- [About](${url('/about/')}): foundry colophon, 1000-UPM drawing standards and principals`,
    `- [Contact](${url('/contact/')}): licensing desk, custom cuts and archive support`,
    '',
    '## Digital catalog releases',
    ...catalog
      .sort((a, b) => a.data.order - b.data.order)
      .map(
        (item) =>
          `- [${item.data.title}](${url(`/catalog/${item.id}/`)}): ${item.data.category} · ${site.payments.symbol}${item.data.price} Solo · ${item.data.itemCount} (${item.data.formats.join(', ')}) — ${item.data.summary}`,
      ),
    '',
    '## Perpetual EULA summary',
    ...eula
      .sort((a, b) => a.data.position - b.data.position)
      .map((r) => `- ${r.data.ruleNumber} — ${r.data.title}: ${r.data.plainNote}`),
    '',
    '## Specimen journal',
    ...journal
      .sort((a, b) => +b.data.date - +a.data.date)
      .map((p) => `- [${p.data.title}](${url(`/journal/${p.id}/`)}): ${p.data.description}`),
    '',
    '## Policies',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
