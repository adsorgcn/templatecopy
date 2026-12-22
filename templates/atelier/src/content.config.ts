/**
 * Content collections for the Atelier studio template.
 * Each block defines one folder or JSON ledger inside src/content/.
 * Add a case study, service, journal essay, team member or policy by copying
 * an existing file in the same folder and editing its fields.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

/** Architectural vector plates rendered by src/components/DraftPlate.astro. */
export const plates = [
  'checkout-flow',
  'token-grid',
  'latency-pipe',
  'funnel-arch',
  'type-specimen',
  'cad-elevation',
] as const;

/** Geometric monogram patterns rendered on /about/ and journal author cards. */
export const monogramGeometries = ['compass', 'grid', 'vernier', 'plumb', 'isometric', 'elevation'] as const;

const list = (path: string) =>
  file(path, {
    parser: (raw) => (JSON.parse(raw) as Record<string, unknown>[]).map((item, i) => ({ id: String(item.id ?? i), ...item, position: i })),
  });

const md = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.md' });
const json = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.json' });

/** Case studies → /work/ and /work/<slug>/ */
const work = defineCollection({
  loader: md('work'),
  schema: z.object({
    client: text(),
    title: text(),
    summary: z.string().min(45).max(210).transform(typo),
    industry: text(),
    category: z.enum(['Product Engineering', 'Design Systems', 'Conversion & Speed', 'Brand & Web']),
    deliverables: z.array(text()).min(2),
    services: z.array(reference('services')).default([]),
    timeline: text(),
    year: z.number().int(),
    date: z.coerce.date(),
    featured: z.boolean().default(true),
    order: z.number().default(100),
    plate: z.enum(plates),
    stats: z
      .array(
        z.object({
          label: text(),
          value: text(),
          before: text(),
          after: text(),
        }),
      )
      .length(3),
    redline: z.object({
      drawingNo: text(),
      bottleneckTitle: text(),
      bottleneckNotes: z.array(text()).min(2).max(4),
      shippedTitle: text(),
      shippedNotes: z.array(text()).min(2).max(4),
    }),
    quote: z.object({
      text: text(),
      author: text(),
      role: text(),
    }),
  }),
});

/** Studio capabilities → /services/ and /services/<slug>/ */
const services = defineCollection({
  loader: md('services'),
  schema: z.object({
    code: text(),
    title: text(),
    tagline: text(),
    summary: z.string().min(45).max(210).transform(typo),
    plate: z.enum(plates),
    feeBand: text(),
    duration: text(),
    deliverables: z.array(text()).min(4),
    cadence: z
      .array(
        z.object({
          week: text(),
          phase: text(),
          output: text(),
        }),
      )
      .min(3),
    order: z.number().default(100),
  }),
});

/** Essay journal → /journal/, /journal/<slug>/ and /journal/rss.xml */
const journal = defineCollection({
  loader: md('journal'),
  schema: z.object({
    title: text(),
    description: z.string().min(50).max(200).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('team'),
    tags: z.array(text()).default([]),
    plate: z.enum(plates).default('type-specimen'),
    drawingNo: text(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** Studio principals & engineers → /about/ and journal bylines */
const team = defineCollection({
  loader: json('team'),
  schema: z.object({
    name: text(),
    role: text(),
    studio: z.enum(['Zurich', 'Montreal']),
    discipline: text(),
    yearsActive: z.number().int(),
    geometry: z.enum(monogramGeometries).default('compass'),
    bio: text(),
    order: z.number().default(100),
  }),
});

/** Fixed-scope & retainer plans → /pricing/ (`id` matches site.payments.links) */
const plans = defineCollection({
  loader: json('plans'),
  schema: z.object({
    id: z.string(),
    code: text(),
    name: text(),
    blurb: text(),
    price: z.number().nullable(),
    unit: text(),
    turnaround: text(),
    deliverables: z.array(text()).min(3),
    cta: text(),
    featured: z.boolean().default(false),
    order: z.number(),
  }),
});

/** Scope modules for the interactive Live Scope & Timeline Caliper on / and /pricing/ */
const scopes = defineCollection({
  loader: list('src/content/scopes.json'),
  schema: z.object({
    position: z.number(),
    id: z.string(),
    code: text(),
    label: text(),
    summary: text(),
    weeks: z.number().int().positive(),
    feeMin: z.number().int().positive(),
    feeMax: z.number().int().positive(),
    retainerMonthly: z.number().int().positive(),
    defaultChecked: z.boolean().default(false),
    weeklyOutputs: z.array(text()).min(2),
  }),
});

/** Comparison matrix rows on /pricing/ */
const compare = defineCollection({
  loader: list('src/content/compare.json'),
  schema: z.object({
    position: z.number(),
    group: text(),
    feature: text(),
    values: z.record(z.string(), z.union([z.boolean(), text()])),
  }),
});

/** Native <details> FAQ items + FAQPage JSON-LD */
const faq = defineCollection({
  loader: list('src/content/faq.json'),
  schema: z.object({
    position: z.number(),
    question: text(),
    answer: text(),
    on: z.array(z.enum(['home', 'pricing'])),
  }),
});

/** Policies → /privacy/, /terms/, /refund/ */
const legal = defineCollection({
  loader: md('legal'),
  schema: z.object({
    code: text(),
    title: text(),
    description: z.string().min(40).max(200).transform(typo),
    updated: z.coerce.date(),
  }),
});

export const collections = {
  work,
  services,
  journal,
  team,
  plans,
  scopes,
  compare,
  faq,
  legal,
};
