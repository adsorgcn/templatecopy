/**
 * Content collections for the Timber ("Joinery & Stone") workshop template.
 * Each block defines one folder or JSON ledger inside src/content/.
 * Add a completed project, material swatch, workshop notebook, craftsperson or policy
 * by copying an existing file in the same folder and editing its fields.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

/** Architectural millwork & structural vector drawings rendered by JoineryElevationSvg.astro. */
export const elevationVariants = [
  'kitchen-elevation',
  'timber-extension',
  'joinery-detail',
  'courtyard-plan',
  'wardrobe-wall',
  'utility-bootroom',
] as const;

/** Material swatch micro-hatch patterns rendered by MaterialSwatchSvg.astro. */
export const swatchPatterns = [
  'quartersawn-oak',
  'smoked-walnut',
  'english-ash',
  'charred-larch',
  'oolitic-limestone',
  'pennant-stone',
  'lime-plaster',
  'cast-brass',
] as const;

/** Craftsman tool & joinery emblem crests rendered by CraftsmanCrest.astro. */
export const crestTools = ['dovetail', 'mortise', 'plumb', 'dividers', 'mallet'] as const;

const list = (path: string) =>
  file(path, {
    parser: (raw) =>
      (JSON.parse(raw) as Record<string, unknown>[]).map((item, i) => ({
        id: String(item.id ?? i),
        ...item,
        position: i,
      })),
  });

const md = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.md' });
const json = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.json' });

/** Completed residential & courtyard commissions → /projects/ and /projects/<slug>/ */
const projects = defineCollection({
  loader: md('projects'),
  schema: z.object({
    title: text(),
    property: text(),
    location: text(),
    architect: text(),
    category: z.enum([
      'Kitchen & Pantry',
      'Timber Extension',
      'Whole-Floor Joinery',
      'Courtyard & Landscape',
    ]),
    summary: z.string().min(45).max(220).transform(typo),
    areaSqm: z.number().positive(),
    buildWeeks: z.number().int().positive(),
    benchWeeks: z.number().int().positive(),
    siteWeeks: z.number().int().positive(),
    timberSpecies: text(),
    stoneOrigin: text(),
    finishSpec: text(),
    guideBudget: text(),
    year: z.number().int(),
    date: z.coerce.date(),
    featured: z.boolean().default(true),
    order: z.number().default(100),
    drawingNo: text(),
    drawingVariant: z.enum(elevationVariants),
    scope: z
      .array(
        z.object({
          trade: text(),
          specification: text(),
          dimension: text(),
        }),
      )
      .min(4),
    scrubber: z.object({
      stripoutTitle: text(),
      stripoutNotes: z.array(text()).min(2).max(4),
      finishedTitle: text(),
      finishedNotes: z.array(text()).min(2).max(4),
    }),
    metrics: z
      .array(
        z.object({
          label: text(),
          stripout: text(),
          completed: text(),
        }),
      )
      .length(3),
    quote: z.object({
      text: text(),
      author: text(),
      role: text(),
    }),
  }),
});

/** 8 Workshop timber, stone, lime-plaster & hardware swatches → /craft/ */
const materials = defineCollection({
  loader: list('src/content/materials.json'),
  schema: z.object({
    position: z.number(),
    id: z.string(),
    code: text(),
    name: text(),
    category: z.enum(['Timber', 'Stone', 'Plaster', 'Hardware']),
    origin: text(),
    moistureOrDensity: text(),
    finish: text(),
    maintenance: text(),
    applications: z.array(text()).min(2),
    pattern: z.enum(swatchPatterns),
    tierLabel: text(),
    featured: z.boolean().default(false),
  }),
});

/** Project scope profiles for RenovationEstimator.astro on / and /estimator/ */
const scopes = defineCollection({
  loader: list('src/content/scopes.json'),
  schema: z.object({
    position: z.number(),
    id: z.string(),
    code: text(),
    label: text(),
    summary: text(),
    defaultArea: z.number().int().min(8).max(120),
    minRecommendedArea: z.number().int().min(8).max(120),
    maxRecommendedArea: z.number().int().min(8).max(120),
    millworkPerSqm: z.number().int().positive(),
    labourMepPerSqm: z.number().int().positive(),
    baseSetupFee: z.number().int().nonnegative(),
    baseWeeks: z.number().positive(),
    sqmPerWeek: z.number().positive(),
    benchSharePct: z.number().int().min(20).max(80),
    surveyFee: z.number().int().positive(),
    drawingVariant: z.enum(elevationVariants),
    inclusions: z.array(text()).min(3),
  }),
});

/** Tactile material tiers for RenovationEstimator.astro on / and /estimator/ */
const tiers = defineCollection({
  loader: list('src/content/tiers.json'),
  schema: z.object({
    position: z.number(),
    id: z.string(),
    code: text(),
    label: text(),
    shortLabel: text(),
    multiplier: z.number().positive(),
    leadWeeksDelta: z.number().int().nonnegative(),
    timberSpec: text(),
    surfaceSpec: text(),
    hardwareSpec: text(),
    pattern: z.enum(swatchPatterns),
    defaultSelected: z.boolean().default(false),
  }),
});

/** Paid pre-contract survey & sample packages → /estimator/#survey-package (`id` matches site.payments.links) */
const packages = defineCollection({
  loader: json('packages'),
  schema: z.object({
    id: z.string(),
    code: text(),
    name: text(),
    summary: text(),
    price: z.number().int().positive(),
    turnaround: text(),
    creditNote: text(),
    deliverables: z.array(text()).min(3),
    ctaLabel: text(),
    featured: z.boolean().default(false),
    order: z.number(),
  }),
});

/** 5-stage build contract schedule → /process/ and / */
const stages = defineCollection({
  loader: list('src/content/stages.json'),
  schema: z.object({
    position: z.number(),
    code: text(),
    stageNumber: z.number().int().min(1).max(5),
    title: text(),
    weeksWindow: text(),
    paymentMilestone: text(),
    summary: text(),
    deliverables: z.array(text()).min(3),
    signOffGate: text(),
  }),
});

/** Workshop notebooks → /journal/, /journal/<slug>/ and /journal/rss.xml */
const journal = defineCollection({
  loader: md('journal'),
  schema: z.object({
    title: text(),
    description: z.string().min(50).max(200).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('team'),
    tags: z.array(text()).default([]),
    drawingVariant: z.enum(elevationVariants).default('joinery-detail'),
    drawingNo: text(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** Master joiners, surveyors & stonemasons → /about/ and journal bylines */
const team = defineCollection({
  loader: json('team'),
  schema: z.object({
    name: text(),
    role: text(),
    benchOrSite: z.enum(['Stroudwater Bench', 'Site & Masonry']),
    specialty: text(),
    yearsAtBench: z.number().int().positive(),
    crest: z.enum(crestTools).default('dovetail'),
    bio: text(),
    order: z.number().default(100),
  }),
});

/** Native <details> FAQ items + FAQPage JSON-LD */
const faq = defineCollection({
  loader: list('src/content/faq.json'),
  schema: z.object({
    position: z.number(),
    question: text(),
    answer: text(),
    on: z.array(z.enum(['home', 'process', 'estimator'])),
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
  projects,
  materials,
  scopes,
  tiers,
  packages,
  stages,
  journal,
  team,
  faq,
  legal,
};
