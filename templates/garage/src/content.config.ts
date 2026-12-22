/**
 * Content collections for the Garage independent workshop template.
 * Each block defines one folder or JSON ledger inside src/content/.
 * Add a service bay, owner bulletin, technician or policy by copying an existing
 * file in the same folder and updating its fields.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

/** Technical service-manual schematics rendered by src/components/WorkshopSchematicSvg.astro. */
export const schematics = [
  'camber-alignment',
  'hv-coolant-loop',
  'rotor-micrometer',
  'bay-floor-plan',
  'heatpump-manifold',
  'ceramic-cross-section',
] as const;

/** Geometric stamp badges rendered for technicians on /about/ and bulletin bylines. */
export const badgePatterns = ['hex-socket', 'hv-delta', 'laser-cross', 'micrometer', 'cleanroom'] as const;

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

/** Service departments → /services/ and /services/[slug]/ */
const services = defineCollection({
  loader: md('services'),
  schema: z.object({
    code: text(),
    bay: text(),
    title: text(),
    tagline: text(),
    summary: z.string().min(45).max(210).transform(typo),
    schematic: z.enum(schematics),
    flatRateFrom: z.number().int().positive(),
    labourHours: text(),
    turnaround: text(),
    torqueOrSpec: text(),
    warranty: text(),
    defaultOpId: z.string(),
    includedChecks: z.array(text()).min(4),
    processSteps: z
      .array(
        z.object({
          step: text(),
          phase: text(),
          tolerance: text(),
        }),
      )
      .min(3),
    order: z.number().default(100),
  }),
});

/** Owner maintenance & inspection bulletins → /guides/, /guides/[slug]/ and /guides/rss.xml */
const guides = defineCollection({
  loader: md('guides'),
  schema: z.object({
    bulletinNo: text(),
    title: text(),
    description: z.string().min(50).max(200).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('technicians'),
    category: z.enum(['Chassis & Tyres', 'Hydraulics & Regen', '800V Thermal Systems', 'Pre-Purchase Metrology']),
    schematic: z.enum(schematics),
    keySpec: text(),
    relatedService: reference('services'),
    featured: z.boolean().default(true),
    draft: z.boolean().default(false),
  }),
});

/** Drivetrains powering step 01 of src/components/JobCardBuilder.astro */
const drivetrains = defineCollection({
  loader: list('src/content/drivetrains.json'),
  schema: z.object({
    position: z.number(),
    id: z.string(),
    code: text(),
    label: text(),
    shortLabel: text(),
    labourRate: z.number().int().positive(),
    bayStamp: text(),
    fluidSpec: text(),
    torqueSpec: text(),
    partsMultiplier: z.number().positive(),
    defaultSelected: z.boolean().default(false),
  }),
});

/** Flat-rate service operations powering step 02 of src/components/JobCardBuilder.astro */
const operations = defineCollection({
  loader: list('src/content/operations.json'),
  schema: z.object({
    position: z.number(),
    id: z.string(),
    code: text(),
    label: text(),
    hours: z.number().positive(),
    partsCost: z.number().nonnegative(),
    partsSpec: text(),
    torqueNote: text(),
    defaultChecked: z.boolean().default(false),
  }),
});

/** Fixed-fee diagnostic & pre-purchase inspection deposits on /job-card/ (`id` matches site.payments.links) */
const deposits = defineCollection({
  loader: list('src/content/deposits.json'),
  schema: z.object({
    position: z.number(),
    id: z.string(),
    code: text(),
    bay: text(),
    title: text(),
    summary: text(),
    price: z.number().int().positive(),
    duration: text(),
    creditRule: text(),
    deliverables: z.array(text()).min(3),
    ctaLabel: text(),
  }),
});

/** B2B local fleet preventative maintenance tiers (5–40 vehicles) on /fleet-care/ */
const fleetPlans = defineCollection({
  loader: list('src/content/fleet-plans.json'),
  schema: z.object({
    position: z.number(),
    id: z.string(),
    code: text(),
    name: text(),
    fleetBand: text(),
    rateDisplay: text(),
    rateUnit: text(),
    slaTurnaround: text(),
    blurb: text(),
    included: z.array(text()).min(4),
    featured: z.boolean().default(false),
  }),
});

/** SLA comparison table rows on /fleet-care/ */
const fleetSla = defineCollection({
  loader: list('src/content/fleet-sla.json'),
  schema: z.object({
    position: z.number(),
    group: text(),
    metric: text(),
    values: z.object({
      rotational: text(),
      priority: text(),
      zeroDowntime: text(),
    }),
  }),
});

/** Certified HV & mechanical technicians → /about/ and bulletin bylines */
const technicians = defineCollection({
  loader: json('technicians'),
  schema: z.object({
    name: text(),
    role: text(),
    bayAssignment: text(),
    hvLevel: text(),
    certId: text(),
    yearsActive: z.number().int().positive(),
    pattern: z.enum(badgePatterns).default('hex-socket'),
    bio: text(),
    order: z.number().default(100),
  }),
});

/** Calibrated workshop equipment & metrology instruments → /about/ */
const equipment = defineCollection({
  loader: list('src/content/equipment.json'),
  schema: z.object({
    position: z.number(),
    id: z.string(),
    bay: text(),
    instrument: text(),
    purpose: text(),
    standard: text(),
    tolerance: text(),
    calibratedUntil: text(),
  }),
});

/** Native <details> FAQ items + FAQPage JSON-LD */
const faq = defineCollection({
  loader: list('src/content/faq.json'),
  schema: z.object({
    position: z.number(),
    question: text(),
    answer: text(),
    on: z.array(z.enum(['home', 'job-card', 'fleet'])),
  }),
});

/** Legal & workshop authorisation policies → /privacy/, /terms/, /refund/ */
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
  services,
  guides,
  drivetrains,
  operations,
  deposits,
  fleetPlans,
  fleetSla,
  technicians,
  equipment,
  faq,
  legal,
};
