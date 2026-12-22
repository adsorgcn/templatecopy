/**
 * Content collections for the Forge B2B industrial & OEM/ODM template.
 * Every repeatable item (product assembly, DFM note, sample kit, machine cell,
 * alloy spec, industry application, engineer, FAQ or policy) lives as its own
 * individual file inside src/content/<collection>/.
 */
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

/** Orthographic assembly & cross-section drawings rendered by src/components/AssemblySvg.astro. */
export const assemblyDrawings = [
  'rotary-actuator',
  'milled-enclosure',
  'oring-gland',
  'heatsink-array',
  'planetary-gearhead',
  'cmm-probe',
] as const;

/** Technical engineer monogram badges rendered by src/components/BadgeSvg.astro. */
export const badgeGeometries = ['trunnion', 'caliper', 'crosshair', 'helix'] as const;

const md = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.md' });
const json = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.json' });

/** OEM/ODM machined parts & sub-assemblies → /products/ and /products/<slug>/ */
const products = defineCollection({
  loader: md('products'),
  schema: z.object({
    partNo: text(),
    name: text(),
    category: z.enum(['Actuators & Motion', 'Sealed Enclosures', 'Thermal & Fluid', 'Metrology & Tooling']),
    summary: z.string().min(45).max(210).transform(typo),
    drawing: z.enum(assemblyDrawings),
    hsCode: text(),
    primaryAlloy: text(),
    headlineTolerance: text(),
    surfaceRoughness: text(),
    protectionRating: text(),
    envelopeMm: text(),
    unitMassKg: z.number().positive(),
    nreUsd: z.number().nonnegative(),
    baseLeadDays: z.number().int().positive(),
    sampleKitId: z.string(),
    featured: z.boolean().default(true),
    order: z.number().default(100),
    tiers: z
      .array(
        z.object({
          qty: z.number().int().positive(),
          label: text(),
          unitUsd: z.number().positive(),
          leadDays: z.number().int().positive(),
        }),
      )
      .length(4),
    callouts: z
      .array(
        z.object({
          pin: z.enum(['01', '02', '03', '04', '05', '06']),
          subCode: text(),
          title: text(),
          tolerance: text(),
          material: text(),
          qcTest: text(),
        }),
      )
      .length(6),
    dimensions: z
      .array(
        z.object({
          code: text(),
          feature: text(),
          nominal: text(),
          tolerance: text(),
          gauge: text(),
        }),
      )
      .min(4),
  }),
});

/** DFM engineering design guides → /notes/, /notes/<slug>/ and /notes/rss.xml */
const notes = defineCollection({
  loader: md('notes'),
  schema: z.object({
    docNo: text(),
    title: text(),
    description: z.string().min(50).max(200).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('team'),
    topic: z.enum(['5-Axis Milling', 'Sealing & IP68', 'Surface Finishing', 'Export Logistics']),
    tags: z.array(text()).default([]),
    drawing: z.enum(assemblyDrawings),
    keyRule: text(),
    relatedProducts: z.array(reference('products')).default([]),
    draft: z.boolean().default(false),
  }),
});

/** Physical Engineering Sample Kits → / and /rfq/#sample-kits (`id` matches site.payments.links) */
const kits = defineCollection({
  loader: json('kits'),
  schema: z.object({
    id: z.string(),
    code: text(),
    name: text(),
    summary: text(),
    priceUsd: z.number().positive(),
    creditNote: text(),
    dispatch: text(),
    weightKg: text(),
    contents: z.array(text()).min(4),
    featured: z.boolean().default(false),
    order: z.number(),
  }),
});

/** CNC, EDM, die-cast & metrology equipment cells → /capabilities/ */
const machines = defineCollection({
  loader: json('machines'),
  schema: z.object({
    bay: text(),
    model: text(),
    process: text(),
    units: z.number().int().positive(),
    envelope: text(),
    repeatability: text(),
    spindleOrSpec: text(),
    order: z.number(),
  }),
});

/** Certified raw stock & alloy grades → /capabilities/#alloys */
const alloys = defineCollection({
  loader: json('alloys'),
  schema: z.object({
    grade: text(),
    family: z.enum(['Aluminum', 'Stainless Steel', 'Copper & Brass', 'Titanium', 'Polymer']),
    temper: text(),
    tensileMpa: text(),
    densityGcm3: text(),
    minTolerance: text(),
    finishes: text(),
    typicalParts: text(),
    order: z.number(),
  }),
});

/** OEM customer application deployments → / */
const applications = defineCollection({
  loader: json('applications'),
  schema: z.object({
    code: text(),
    sector: text(),
    clientAlias: text(),
    partRef: reference('products'),
    alloyUsed: text(),
    annualVolume: text(),
    challenge: text(),
    outcome: text(),
    metricLabel: text(),
    metricValue: text(),
    order: z.number(),
  }),
});

/** Plant & metrology engineering leads → /about/ and note bylines */
const team = defineCollection({
  loader: json('team'),
  schema: z.object({
    name: text(),
    role: text(),
    department: text(),
    yearsExperience: z.number().int().positive(),
    badge: z.enum(badgeGeometries).default('trunnion'),
    bio: text(),
    order: z.number(),
  }),
});

/** Procurement & DFM FAQ entries → / and /rfq/ + FAQPage JSON-LD */
const faq = defineCollection({
  loader: json('faq'),
  schema: z.object({
    question: text(),
    answer: text(),
    on: z.array(z.enum(['home', 'rfq'])),
    order: z.number(),
  }),
});

/** Legal & export trade policies → /privacy/, /terms/, /refund/ */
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
  products,
  notes,
  kits,
  machines,
  alloys,
  applications,
  team,
  faq,
  legal,
};
