/**
 * Content collections for the Counsel law, tax & executive advisory template.
 * Each block defines one folder or JSON ledger inside src/content/.
 * Add a practice area, partner, representative result, client briefing or fee tier
 * by copying an existing file in the same folder and editing its fields.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

/** Engraved geometric diagrams rendered by src/components/BriefDiagram.astro. */
export const diagrams = [
  'holding-tree',
  'treaty-conduit',
  'ip-ring',
  'dispute-timeline',
  'governance-matrix',
  'compliance-ledger',
] as const;

/** Engraved geometric chambers seals rendered by src/components/PartnerSeal.astro. */
export const partnerSeals = [
  'octagram',
  'astrolabe',
  'lattice',
  'scales',
  'chevron',
  'ledger',
] as const;

export const triageAreaIds = [
  'corporate-ma',
  'tax-structuring',
  'tech-ip-licensing',
  'commercial-disputes',
] as const;

const list = (path: string) =>
  file(path, {
    parser: (raw) =>
      (JSON.parse(raw) as Record<string, unknown>[]).map((item, i) => ({
        id: String(item.id ?? i),
        ...item,
        position: i,
      })),
  });

const single = (path: string) =>
  file(path, {
    parser: (raw) => [{ id: 'config', ...(JSON.parse(raw) as Record<string, unknown>) }],
  });

const md = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.md' });
const json = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.json' });

/** Practice groups → /practices/ and /practices/<slug>/ */
const practices = defineCollection({
  loader: md('practices'),
  schema: z.object({
    code: text(),
    title: text(),
    shortTitle: text(),
    triageArea: z.enum(triageAreaIds),
    tagline: text(),
    summary: z.string().min(45).max(210).transform(typo),
    diagram: z.enum(diagrams),
    leadPartner: reference('partners'),
    coCounsel: z.array(reference('partners')).default([]),
    phaseOneFee: text(),
    executionBand: text(),
    turnaround: text(),
    deliverables: z.array(text()).min(4),
    stages: z
      .array(
        z.object({
          stage: text(),
          title: text(),
          fee: text(),
          output: text(),
        }),
      )
      .min(3),
    order: z.number().default(100),
  }),
});

/** Chambers partners → /partners/ and /partners/<slug>/ */
const partners = defineCollection({
  loader: md('partners'),
  schema: z.object({
    name: text(),
    role: text(),
    chambers: z.enum(['London', 'Toronto', 'London & Toronto']),
    docketCode: text(),
    seal: z.enum(partnerSeals),
    yearsPracticing: z.number().int(),
    admissions: z.array(text()).min(2),
    languages: z.array(text()).min(1),
    education: z.array(text()).min(1),
    focus: z.array(text()).min(3),
    summary: z.string().min(45).max(210).transform(typo),
    directDesk: z.string(),
    quote: text(),
    order: z.number().default(100),
  }),
});

/** Anonymized representative matter results → /results/ and home proof ledger */
const results = defineCollection({
  loader: json('results'),
  schema: z.object({
    docketNo: text(),
    practice: reference('practices'),
    practiceLabel: text(),
    leadPartner: reference('partners'),
    clientProfile: text(),
    jurisdictions: text(),
    title: text(),
    posture: text(),
    outcome: text(),
    metrics: z
      .array(
        z.object({
          label: text(),
          value: text(),
        }),
      )
      .length(3),
    feeStructure: text(),
    year: z.number().int(),
    featured: z.boolean().default(true),
    order: z.number().default(100),
  }),
});

/** Client briefings & legal/tax memoranda → /briefings/, /briefings/<slug>/ and /briefings/rss.xml */
const briefings = defineCollection({
  loader: md('briefings'),
  schema: z.object({
    docketNo: text(),
    title: text(),
    description: z.string().min(50).max(200).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('partners'),
    practice: reference('practices'),
    jurisdiction: text(),
    tags: z.array(text()).default([]),
    diagram: z.enum(diagrams).default('treaty-conduit'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** Fixed-fee schedules & retainer tiers → /fees/ (`id` matches site.payments.links) */
const fees = defineCollection({
  loader: json('fees'),
  schema: z.object({
    id: z.string(),
    code: text(),
    name: text(),
    blurb: text(),
    price: z.number().nullable(),
    priceDisplay: text(),
    unit: text(),
    turnaround: text(),
    deliverables: z.array(text()).min(4),
    cta: text(),
    featured: z.boolean().default(false),
    order: z.number(),
  }),
});

/** Interactive Matter Triage & Fixed-Fee Scope Dossier configuration on / and /consult/ */
const triage = defineCollection({
  loader: single('src/content/triage.json'),
  schema: z.object({
    disclaimer: text(),
    areas: z
      .array(
        z.object({
          id: z.enum(triageAreaIds),
          label: text(),
          citation: text(),
          practiceSlug: z.string(),
          partnerSlug: reference('partners'),
          memorandumTitle: text(),
          phase1Base: z.number().int().positive(),
          phase2MinBase: z.number().int().positive(),
          phase2MaxBase: z.number().int().positive(),
          retainerBase: z.number().int().positive(),
          standardDays: text(),
          expeditedDays: text(),
          documents: z.array(text()).length(4),
        }),
      )
      .min(4),
    scopes: z
      .array(
        z.object({
          id: z.string(),
          label: text(),
          code: text(),
          multiplier: z.number().positive(),
          note: text(),
          annexDoc: text(),
        }),
      )
      .min(3),
    urgencies: z
      .array(
        z.object({
          id: z.string(),
          label: text(),
          code: text(),
          multiplier: z.number().positive(),
          surchargeNote: text(),
        }),
      )
      .min(2),
  }),
});

/** Fee comparison ledger rows on /fees/ */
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
    on: z.array(z.enum(['home', 'fees', 'consult'])),
  }),
});

/** Governance & policies → /privacy/, /terms/, /refund/ */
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
  practices,
  partners,
  results,
  briefings,
  fees,
  triage,
  compare,
  faq,
  legal,
};
