import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

// Plain-text technical catalog & capability index for AI assistants (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [products, notes, kits, machines, alloys, legal] = await Promise.all([
    getCollection('products'),
    getCollection('notes', (n) => !n.data.draft),
    getCollection('kits'),
    getCollection('machines'),
    getCollection('alloys'),
    getCollection('legal'),
  ]);

  const lines = [
    `# ${site.name} — ${site.tagline}`,
    '',
    `> ${site.description}`,
    '',
    '## Core Plant Pages',
    `- [Home](${url('/')}): Interactive Exploded Assembly Inspector, Live MOQ/Lead-Time BOM Quoter, tolerance matrix and export capabilities`,
    `- [OEM Products & Reference Assemblies](${url('/products/')}): 5-axis machined housings, sealed actuators, bulkheads, skived cold-plates and CMM fixtures`,
    `- [Manufacturing Capabilities](${url('/capabilities/')}): 26 CNC, turn-mill, wire EDM & vacuum die-cast cells, certified alloy matrix and anodize schedules`,
    `- [Quality Lab & CMM Metrology](${url('/quality/')}): 4-stage inspection gates, specimen First-Article CMM report and ISPM-15 VCI export crating`,
    `- [BOM Quoter & Custom Print RFQ Desk](${url('/rfq/')}): Live volume break estimator, STEP/PDF inquiry intake and physical Engineering Sample Kits`,
    `- [DFM Application Notes](${url('/notes/')}): Design for Manufacturability engineering guides for CNC wall stability, IP68 O-rings, hardcoat thread allowances and export crating`,
    `- [About Plant & Engineers](${url('/about/')}): Floor architecture, operating principles and senior CAM/metrology leads`,
    `- [Contact Desks](${url('/contact/')}): Direct RFQ, quality metrology, export logistics and legal desks`,
    '',
    '## OEM Reference Assemblies',
    ...products
      .sort((a, b) => a.data.order - b.data.order)
      .map(
        (p) =>
          `- [${p.data.partNo} — ${p.data.name}](${url(`/products/${p.id}/`)}): ${p.data.summary} (Tolerance: ${p.data.headlineTolerance}, Alloys: ${p.data.primaryAlloy})`,
      ),
    '',
    '## Engineering Sample Kits',
    ...kits
      .sort((a, b) => a.data.order - b.data.order)
      .map((k) => `- [${k.data.code} ${k.data.name}](${url('/rfq/#sample-kits')}): $${k.data.priceUsd} (${k.data.summary})`),
    '',
    '## Production Machine Cells & Certified Alloys',
    ...machines
      .sort((a, b) => a.data.order - b.data.order)
      .map((m) => `- ${m.data.units}x ${m.data.model}: ${m.data.process} (${m.data.envelope}, ${m.data.repeatability})`),
    ...alloys
      .sort((a, b) => a.data.order - b.data.order)
      .map((a) => `- Alloy ${a.data.grade} (${a.data.family}): UTS ${a.data.tensileMpa}, CTQ ${a.data.minTolerance}`),
    '',
    '## DFM Engineering Application Notes',
    ...notes
      .sort((a, b) => +b.data.date - +a.data.date)
      .map((n) => `- [${n.data.docNo}: ${n.data.title}](${url(`/notes/${n.id}/`)}): ${n.data.description}`),
    '',
    '## Commercial & Legal Policies',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
