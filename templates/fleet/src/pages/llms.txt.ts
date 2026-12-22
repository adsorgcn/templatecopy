import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { formatMoney, tariffTiers } from '../lib/util';

// Plain-text specification directory of the fleet & charter house for AI assistants (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [vehicles, routes, passes, journal, legal] = await Promise.all([
    getCollection('vehicles'),
    getCollection('routes'),
    getCollection('passes'),
    getCollection('journal', (p) => !p.data.draft),
    getCollection('legal'),
  ]);

  const lines = [
    `# ${site.name} — ${site.tagline}`,
    '',
    `> ${site.description}`,
    '',
    '## Core Ledger Pages',
    `- [Home](${url('/')}): Showroom plinth, interactive multi-day Charter Tariff Calculator, fleet ledger and handover standards`,
    `- [Fleet Specification Ledger](${url('/fleet/')}): Six grand tourers, 800V wagons, overland campers and 42ft coastal cruisers`,
    `- [Curated Touring & Coastal Routes](${url('/routes/')}): Multi-day alpine, 800V corridor, fjord overland and coastal sea-lane logbooks`,
    `- [Seasonal Club Passes](${url('/club/')}): 12-month pooled kilometer & charter member passes and comparison matrix`,
    `- [Tariff Calculator & Reserve](${url('/reserve/')}): Live multi-day discount calculator (-12% 7+d, -22% 14+d) and reservation manifest`,
    `- [Field & Route Journal](${url('/journal/')}): Dispatches on alpine passes, 800V winter touring, coastal mooring and luggage geometry`,
    `- [About & Depots](${url('/about/')}): Zurich, Geneva, Antibes & Bergen handover depots and technical crew`,
    `- [Contact](${url('/contact/')}): Direct dispatch, FBO apron and marina concierge communications`,
    '',
    '## Commissioned Vehicles & Vessels',
    ...vehicles
      .sort((a, b) => a.data.order - b.data.order)
      .map((v) => {
        const t = tariffTiers(v.data.dailyRate);
        return `- [${v.data.name} (${v.data.code})](${url(`/fleet/${v.id}/`)}): ${v.data.summary} (${formatMoney(t.day14)}–${formatMoney(t.day1)}/day)`;
      }),
    '',
    '## Multi-Day Routes',
    ...routes
      .sort((a, b) => a.data.order - b.data.order)
      .map((r) => `- [${r.data.code} — ${r.data.title}](${url(`/routes/#${r.id}`)}): ${r.data.days} days, ${r.data.totalDistance} — ${r.data.summary}`),
    '',
    '## Seasonal Club Passes',
    ...passes
      .sort((a, b) => a.data.order - b.data.order)
      .map((p) => `- [${p.data.name}](${url('/club/')}): ${formatMoney(p.data.price)} (${p.data.allowanceSummary}) — ${p.data.blurb}`),
    '',
    '## Field & Route Dispatches',
    ...journal
      .sort((a, b) => +b.data.date - +a.data.date)
      .map((j) => `- [${j.data.title}](${url(`/journal/${j.id}/`)}): ${j.data.description}`),
    '',
    '## Charter Terms & Policies',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
