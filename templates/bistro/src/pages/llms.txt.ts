import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { money } from '../lib/util';

// Plain-text directory of the venue, menu, cellar, larder and policies (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [dishes, pours, pantry, journal, legal] = await Promise.all([
    getCollection('dishes'),
    getCollection('pours'),
    getCollection('pantry'),
    getCollection('journal', (p) => !p.data.draft),
    getCollection('legal'),
  ]);

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `- Address: ${site.company.address}`,
    `- Hours: ${site.hours.summary}`,
    `- Contact: ${site.email}${site.phone ? ` · ${site.phone}` : ''}`,
    '',
    '## Main Pages',
    `- [Home](${url('/')}): Tonight's wood-oven hours, interactive dietary menu sheet & shared guest check builder`,
    `- [Seasonal Menu](${url('/menu/')}): Evening Hearth, 125ml Cellar Pours, Sunday Lunch & Zero-Proof Ferments`,
    `- [Reserve a Table](${url('/reserve/')}): Dining room reservations, Sunday Supper tickets, Chef's Counter & gift cards`,
    `- [Private Dining](${url('/private-dining/')}): 14-seat vaulted Cellar Room, floor plans & family-style menus`,
    `- [Bakery & Pantry](${url('/pantry/')}): Stone-milled sourdough loaves, cultured butter, chili crisp & gift hampers`,
    `- [Kitchen & Cellar Journal](${url('/journal/')}): Notes on grain milling, wood fire, zero-proof shrubs & wines`,
    `- [About](${url('/about/')}): Our team, stone mill, refractory oven & regional grower ledger`,
    `- [Contact & Map](${url('/contact/')}): Service hours by day, street map, step-free transit & allergy hotline`,
    '',
    '## Seasonal Dishes',
    ...dishes
      .sort((a, b) => a.data.position - b.data.position)
      .map((d) => `- ${d.data.name} (${money(d.data.price)}, ${d.data.menu}): ${d.data.notes}`),
    '',
    '## Cellar & Zero-Proof Pours',
    ...pours
      .sort((a, b) => a.data.position - b.data.position)
      .map(
        (p) =>
          `- ${p.data.name} (${p.data.pourSize} ${money(p.data.glassPrice)}${p.data.zeroProof ? ', Zero-Proof' : ''}): ${p.data.notes}`,
      ),
    '',
    '## Morning Bakery & Pantry',
    ...pantry
      .sort((a, b) => a.data.order - b.data.order)
      .map((p) => `- [${p.data.name}](${url('/pantry/')}) (${p.data.weight}, ${money(p.data.price)}): ${p.data.summary}`),
    '',
    '## Kitchen & Cellar Journal',
    ...journal
      .sort((a, b) => +b.data.date - +a.data.date)
      .map((j) => `- [${j.data.title}](${url(`/journal/${j.id}/`)}): ${j.data.description}`),
    '',
    '## House Policies',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
