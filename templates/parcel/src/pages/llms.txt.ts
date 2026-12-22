import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { compassLabel, formatListingPrice, formatSqmRate } from '../lib/util';

// Plain-text architectural ledger of the entire site for AI assistants (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [listings, districts, agents, journal, legal] = await Promise.all([
    getCollection('listings'),
    getCollection('districts'),
    getCollection('agents'),
    getCollection('journal', (j) => !j.data.draft),
    getCollection('legal'),
  ]);

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Main sections',
    `- [Home](${url('/')}): interactive sun-path floorplan showcase, property search ledger, district $/m² benchmarks`,
    `- [Listings](${url('/listings/')}): filterable index of architectural homes for sale, spaces to let and sold benchmarks`,
    `- [Districts](${url('/districts/')}): neighbourhood guides with median $/m², ceiling heights, eras and transit times`,
    `- [Valuation](${url('/valuation/')}): interactive $/m² property valuation estimator and developer featured-listing packages`,
    `- [Agents](${url('/agents/')}): architectural brokers and surveyors by district specialty`,
    `- [Journal](${url('/journal/')}): essays on daylight orientation, $/m² floorplate audits, acoustics and structural permits`,
    `- [About](${url('/about/')}): how ${site.name} measures floorplans, sun-paths and price per square metre`,
    `- [Contact](${url('/contact/')}): book a private viewing, request a valuation or enquire about developer releases`,
    '',
    '## Property listings',
    ...listings
      .sort((a, b) => a.data.order - b.data.order)
      .map(
        (l) =>
          `- [${l.data.lotCode}: ${l.data.title}](${url(`/listings/${l.id}/`)}): ${l.data.areaSqm} m² · ${formatListingPrice(l.data.price, l.data.tenure)} (${formatSqmRate(l.data.price, l.data.areaSqm, l.data.tenure)}) · Aspect ${compassLabel(l.data.aspectDegrees)}`,
      ),
    '',
    '## District guides',
    ...districts
      .sort((a, b) => a.data.order - b.data.order)
      .map(
        (d) =>
          `- [${d.data.name}](${url(`/districts/${d.id}/`)}): Median $${d.data.medianSqmSale}/m² sale · $${d.data.medianSqmRent}/m²/mo rent · ${d.data.era}`,
      ),
    '',
    '## Brokers & surveyors',
    ...agents
      .sort((a, b) => a.data.order - b.data.order)
      .map((a) => `- [${a.data.name}](${url('/agents/')}): ${a.data.role}`),
    '',
    '## Journal essays',
    ...journal
      .sort((a, b) => +b.data.date - +a.data.date)
      .map((j) => `- [${j.data.title}](${url(`/journal/${j.id}/`)}): ${j.data.description}`),
    '',
    '## Policies',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
