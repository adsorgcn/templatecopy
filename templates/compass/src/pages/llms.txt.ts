import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { formatMeters, formatMoney, shortDate } from '../lib/util';

// Plain-text cartographic directory of the outfitter for AI assistants (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [expeditions, departures, leaders, notes, tariffs, legal] = await Promise.all([
    getCollection('expeditions'),
    getCollection('departures'),
    getCollection('leaders'),
    getCollection('field-notes', (n) => !n.data.draft),
    getCollection('tariffs'),
    getCollection('legal'),
  ]);

  const expMap = new Map(expeditions.map((e) => [e.id, e.data.title]));

  const lines = [
    `# ${site.name} — ${site.tagline}`,
    '',
    `> ${site.description}`,
    '',
    '## Core Atlas Pages',
    `- [Home](${url('/')}): Field-atlas overview, interactive Day 01–08 Elevation Profile Scrubber & Season/Pack-Weight Calibrator`,
    `- [Expeditions](${url('/expeditions/')}): Six guided multi-day alpine, coastal, gravel-pass and winter plateau crossings`,
    `- [2027 Departure Calendar](${url('/calendar/')}): Twelve scheduled small-group departures (8 walkers max) with live berth counts`,
    `- [Expedition Leaders](${url('/guides/')}): Certified mountain, coastal and high-pass touring guides`,
    `- [Field Notes](${url('/field-notes/')}): Dispatches on mountain hut etiquette, layering, whiteout compass craft and leave-no-trace rations`,
    `- [Reserve a Berth & Charters](${url('/book/')}): Open-berth deposit, private 8-walker charters, readiness reviews and walker questionnaire`,
    `- [About Ridgeline](${url('/about/')}): Eight-walker philosophy, weather-rerouting doctrine and hut stewardship`,
    `- [Basecamp Contact](${url('/contact/')}): Custom charter inquiries and basecamp dispatch desks`,
    '',
    '## Guided Multi-Day Expeditions',
    ...expeditions
      .sort((a, b) => a.data.order - b.data.order)
      .map(
        (e) =>
          `- [${e.data.title}](${url(`/expeditions/${e.id}/`)}): ${e.data.durationDays} days · ${e.data.distanceKm} km · Apex ${formatMeters(e.data.maxElevationM)} · ${e.data.grade} · ${formatMoney(e.data.tariff)}`,
      ),
    '',
    '## 2027 Scheduled Departures',
    ...departures
      .sort((a, b) => a.data.position - b.data.position)
      .map(
        (d) =>
          `- ${d.data.id} · ${expMap.get(d.data.expedition.id) ?? d.data.expedition.id} (${shortDate(d.data.startDate)} – ${shortDate(d.data.endDate)}): ${d.data.status} (${d.data.openBerths}/${d.data.groupCap} berths open, ${formatMoney(d.data.tariff)})`,
      ),
    '',
    '## Expedition Leaders',
    ...leaders
      .sort((a, b) => a.data.order - b.data.order)
      .map((l) => `- [${l.data.name} — ${l.data.role}](${url('/guides/')}): ${l.data.homeRange} (${l.data.firstAidHours} hrs wilderness medical)`),
    '',
    '## Booking Tariffs',
    ...tariffs
      .sort((a, b) => a.data.position - b.data.position)
      .map((t) => `- [${t.data.name}](${url('/book/')}): ${formatMoney(t.data.price)} (${t.data.unit}) — ${t.data.summary}`),
    '',
    '## Field Notes & Dispatches',
    ...notes
      .sort((a, b) => +b.data.date - +a.data.date)
      .map((n) => `- [${n.data.title}](${url(`/field-notes/${n.id}/`)}): ${n.data.description}`),
    '',
    '## Policies & Terms',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
