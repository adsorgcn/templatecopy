import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

// Plain-text workshop directory for AI assistants (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [services, guides, fleetPlans, deposits, legal] = await Promise.all([
    getCollection('services'),
    getCollection('guides', (g) => !g.data.draft),
    getCollection('fleetPlans'),
    getCollection('deposits'),
    getCollection('legal'),
  ]);

  const lines = [
    `# ${site.name} — ${site.tagline}`,
    '',
    `> ${site.description}`,
    '',
    '## Core Workshop Pages',
    `- [Home](${url('/')}): Seven-bay overview, technical schematics, live Job-Card Estimator and invoice transparency rules`,
    `- [Interactive Job-Card Estimator & Drop-Off](${url('/job-card/')}): Live drivetrain flat-rate calculator, pre-purchase inspection deposits and Bay Drop-Off Sheet`,
    `- [Service Bays](${url('/services/')}): All six specialized high-voltage EV, alignment, mechanical, brake, heat-pump and ceramic bays`,
    `- [Fleet Care SLAs](${url('/fleet-care/')}): Preventative maintenance plans and turnaround matrix for 5 to 40 local commercial vehicles`,
    `- [Owner Inspection Bulletins](${url('/guides/')}): Technical notes on EV tyre wear, brake fluid hygroscopy, heat-pump efficiency and pre-purchase checks`,
    `- [About, HV Certifications & Metrology](${url('/about/')}): Workshop charter, certified technicians and ISO-calibrated test benches`,
    `- [Contact & 24/7 Key-Drop](${url('/contact/')}): Direct technician desks, hours and coded Bay 01 locker access`,
    '',
    '## Service Departments (Bays 01–07)',
    ...services
      .sort((a, b) => a.data.order - b.data.order)
      .map(
        (s) =>
          `- [${s.data.bay} — ${s.data.title}](${url(`/services/${s.id}/`)}): ${s.data.summary} (From ${site.payments.symbol}${s.data.flatRateFrom}, ${s.data.turnaround})`,
      ),
    '',
    '## Fixed-Fee Diagnostic & Pre-Purchase Slots',
    ...deposits
      .sort((a, b) => a.data.position - b.data.position)
      .map((d) => `- [${d.data.title}](${url('/job-card/#deposits')}): ${site.payments.symbol}${d.data.price} flat — ${d.data.summary}`),
    '',
    '## B2B Fleet Maintenance Tiers (5–40 Vehicles)',
    ...fleetPlans
      .sort((a, b) => a.data.position - b.data.position)
      .map((p) => `- [${p.data.name} (${p.data.fleetBand})](${url('/fleet-care/')}): ${p.data.rateDisplay} ${p.data.rateUnit} — ${p.data.slaTurnaround}`),
    '',
    '## Owner Maintenance & Inspection Bulletins',
    ...guides
      .sort((a, b) => +b.data.date - +a.data.date)
      .map((g) => `- [${g.data.bulletinNo}: ${g.data.title}](${url(`/guides/${g.id}/`)}): ${g.data.description}`),
    '',
    '## Policies & Warranty Terms',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
