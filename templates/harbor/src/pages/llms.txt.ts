import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { money } from '../lib/format';

// Plain-text overview of the guesthouse for AI assistants (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const base = site.url.replace(/\/$/, '');
  const url = (p: string) => `${base}${p}`;

  const [rooms, offers, vouchers, journal, legal] = await Promise.all([
    getCollection('rooms'),
    getCollection('offers'),
    getCollection('vouchers'),
    getCollection('journal', (p) => !p.data.draft),
    getCollection('legal'),
  ]);

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `- Coordinates: ${site.coordinates.display} (${site.coordinates.elevation})`,
    `- Check-in: ${site.stay.checkIn} · Check-out: ${site.stay.checkOut}`,
    `- Direct booking advantage: 0% portal commission (saves ${site.stay.portalMarkupPct}% vs third-party booking portals) + ${site.stay.directPerk}`,
    '',
    '## Main pages',
    `- [Home](${url('/')}): four-season headland floorplan room picker, supper & sauna overview, seasonal offers and field journal`,
    `- [Rooms & Cabins](${url('/rooms/')}): all six architectural floorplans, m² dimensions and four-season nightly tariffs`,
    `- [Supper Table & Jetty Sauna](${url('/dining/')}): morning larder breakfast, 19:30 coastal supper menu, cellar and wood-fired sauna hours`,
    `- [Seasonal Offers & Gift Vouchers](${url('/offers/')}): multi-night seasonal packages and 24-month headland gift vouchers`,
    `- [Reserve Direct](${url('/book/')}): commission-free room reservation and gift voucher order desk`,
    `- [Tide & Field Journal](${url('/journal/')}): winter sauna tide guide, coastal footpath loop, foraging notes and mail-boat timetable`,
    `- [About](${url('/about/')}): story of the 1894 watch house, architecture and house stewards`,
    `- [Directions & Contact](${url('/contact/')}): train, mail-boat and road approach chart, dog policy and front-desk contact`,
    '',
    '## Rooms & Cabins',
    ...rooms
      .sort((a, b) => a.data.order - b.data.order)
      .map(
        (r) =>
          `- [${r.data.title} (${r.data.roomNumber})](${url(`/rooms/${r.id}/`)}): ${r.data.areaSqm} m², ${r.data.bed}, from ${money(r.data.rates.winter)}/night — ${r.data.summary}`,
      ),
    '',
    '## Seasonal Offers & Gift Vouchers',
    ...offers
      .sort((a, b) => a.data.order - b.data.order)
      .map(
        (o) =>
          `- [${o.data.title}](${url(`/offers/#packages`)}): ${o.data.nights} nights (${o.data.validWindow}), ${money(o.data.packagePrice)} direct — ${o.data.summary}`,
      ),
    ...vouchers
      .sort((a, b) => a.data.order - b.data.order)
      .map(
        (v) =>
          `- [Gift Voucher ${v.data.code}: ${v.data.title}](${url(`/offers/#vouchers`)}): ${money(v.data.amount)} — ${v.data.summary}`,
      ),
    '',
    '## Tide & Field Journal',
    ...journal
      .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
      .map((p) => `- [${p.data.title}](${url(`/journal/${p.id}/`)}): ${p.data.description}`),
    '',
    '## House Policies',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
