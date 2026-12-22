import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { money } from '../lib/util';

export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [treatments, team, guides, packages, legal] = await Promise.all([
    getCollection('treatments'),
    getCollection('team'),
    getCollection('guides', (g) => !g.data.draft),
    getCollection('packages'),
    getCollection('legal'),
  ]);

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `- Practice entity: ${site.company.legalName}`,
    `- Location: ${site.company.address}`,
    `- Contact: ${site.email}${site.phone ? ` · ${site.phone}` : ''}`,
    '',
    '## Main Pages',
    `- [Home](${url('/')}): First-visit body-and-goal triage, out-of-pocket fee estimator, treatments and walkthrough`,
    `- [Treatments](${url('/treatments/')}): One-on-one 60-minute and 45-minute physiotherapy and movement sessions`,
    `- [Practitioners](${url('/team/')}): Registered physiotherapists, credentials, clinical focus and languages`,
    `- [Fees, Packages & Booking](${url('/book/')}): Transparent fee schedule, multi-session packs, gift vouchers and appointment request form`,
    `- [Care Guides](${url('/guides/')}): Illustrated home-exercise and movement guides (${url('/guides/rss.xml')})`,
    `- [About](${url('/about/')}): Practice philosophy, daylight room tour and calm-care accessibility commitments`,
    `- [Contact](${url('/contact/')}): Opening hours, neighbourhood street map, transit directions and inquiry form`,
    '',
    '## Treatments',
    ...treatments
      .sort((a, b) => a.data.order - b.data.order)
      .map(
        (t) =>
          `- [${t.data.title}](${url(`/treatments/${t.id}/`)}): ${t.data.duration} min · ${money(t.data.fee)} — ${t.data.summary}`,
      ),
    '',
    '## Practitioners',
    ...team
      .sort((a, b) => a.data.order - b.data.order)
      .map((m) => `- [${m.data.name}, ${m.data.credentials}](${url(`/team/${m.id}/`)}): ${m.data.summary}`),
    '',
    '## Packages & Vouchers',
    ...packages
      .sort((a, b) => a.data.order - b.data.order)
      .map((p) => `- [${p.data.name}](${url('/book/')}): ${money(p.data.price)} (${p.data.savingsNote})`),
    '',
    '## Care Guides',
    ...guides
      .sort((a, b) => +b.data.date - +a.data.date)
      .map((g) => `- [${g.data.title}](${url(`/guides/${g.id}/`)}): ${g.data.description}`),
    '',
    '## Policies',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
