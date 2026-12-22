import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { getDayMeta, getRoomMeta, formatMoney } from '../lib/util';

// Plain-text index of the symposium for AI assistants (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [speakers, sessions, passes, updates, legal] = await Promise.all([
    getCollection('speakers'),
    getCollection('sessions'),
    getCollection('passes'),
    getCollection('updates', (u) => !u.data.draft),
    getCollection('legal'),
  ]);

  const lines = [
    `# ${site.name} (${site.event.datesLabel} · ${site.event.venueName}, ${site.event.city})`,
    '',
    `> ${site.description}`,
    '',
    '## Main pages',
    `- [Home](${url('/')}): symposium overview, interactive clash-free timetable preview, passes and FAQ`,
    `- [3-Day Schedule](${url('/schedule/')}): all ${sessions.length} talks and workshops across Stage A, Stage B and Room C with .ics export`,
    `- [Speakers](${url('/speakers/')}): ${speakers.length} systems engineers, typemakers and hardware architects`,
    `- [Tickets & Passes](${url('/tickets/')}): single passes, Full + Workshops tier and 1–15 seat team discount calculator`,
    `- [Venue & Floorplan](${url('/venue/')}): ${site.event.venueName} architectural schematic, step-free accessibility and Basel transit`,
    `- [Sponsors & Prospectus](${url('/sponsors/')}): partner organizations and transparent 2027 sponsorship tiers`,
    `- [Dispatches](${url('/updates/')}): production log and announcements`,
    `- [About](${url('/about/')}): editorial charter and organizing committee`,
    `- [Contact](${url('/contact/')}): ticket invoices, sponsorship bookings and accessibility desk`,
    '',
    '## Ticket Passes',
    ...passes
      .sort((a, b) => a.data.order - b.data.order)
      .map((p) => `- [${p.data.name} (${formatMoney(p.data.price)})](${url(`/tickets/?pass=${p.data.id}`)}): ${p.data.blurb}`),
    '',
    '## Speakers',
    ...speakers
      .sort((a, b) => a.data.order - b.data.order)
      .map((s) => `- [${s.data.name} — ${s.data.role}, ${s.data.org}](${url(`/speakers/${s.id}/`)}): ${s.data.topic}`),
    '',
    '## Sessions & Workshops',
    ...sessions.map((s) => {
      const d = getDayMeta(s.data.day);
      const r = getRoomMeta(s.data.room);
      return `- [${d.code} ${s.data.start} · ${r.code} · ${s.data.title}](${url(`/sessions/${s.id}/`)}): ${s.data.summary}`;
    }),
    '',
    '## Dispatches',
    ...updates
      .sort((a, b) => +b.data.date - +a.data.date)
      .map((u) => `- [${u.data.title}](${url(`/updates/${u.id}/`)}): ${u.data.description}`),
    '',
    '## Policies & Code of Conduct',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
