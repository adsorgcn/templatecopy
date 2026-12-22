/**
 * Content collections for Linen.
 * Every repeatable item lives in src/content/ as its own Markdown or JSON entry.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

/** Six fine-line anatomical & movement vector studies drawn by MovementStudy.astro. */
export const studies = [
  'cervical-arc',
  'scapula-glide',
  'lumbar-hinge',
  'stride-cadence',
  'breath-rib',
  'wrist-tendon',
] as const;

/** Four botanical & geometric portrait plates drawn by PractitionerPlate.astro. */
export const portraits = ['birch-leaf', 'fern-arc', 'pine-needle', 'linen-weave'] as const;

/** Body & clinical focus areas shared across treatments, triage and care guides. */
export const bodyAreas = [
  'Neck & Desk',
  'Shoulder & Arm',
  'Lower Back & Spine',
  'Knee & Running',
  'Post-Surgery Rehab',
  'Whole-Body Mobility',
] as const;

const md = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.md' });
const json = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.json' });

/** Treatments → /treatments/<slug>/ */
const treatments = defineCollection({
  loader: md('treatments'),
  schema: z.object({
    title: text(),
    summary: z.string().min(45).max(190).transform(typo),
    duration: z.number().int().positive(),
    fee: z.number().positive(),
    followUpFee: z.number().positive(),
    bodyArea: z.enum(bodyAreas),
    study: z.enum(studies),
    lead: reference('team'),
    focusAreas: z.array(text()).min(3).max(5),
    firstHourSteps: z.array(text()).length(3),
    idealFor: text(),
    order: z.number().int(),
  }),
});

/** Practitioners → /team/<slug>/ */
const team = defineCollection({
  loader: md('team'),
  schema: z.object({
    name: text(),
    role: text(),
    credentials: text(),
    registrationId: text(),
    summary: z.string().min(45).max(190).transform(typo),
    clinicalFocus: z.array(text()).min(2).max(5),
    languages: z.array(text()).min(1),
    room: text(),
    yearsPractising: z.number().int().positive(),
    portrait: z.enum(portraits),
    education: z.array(text()).min(1),
    order: z.number().int(),
  }),
});

/** Illustrated movement & home-care guides → /guides/<slug>/ */
const guides = defineCollection({
  loader: md('guides'),
  schema: z.object({
    title: text(),
    description: z.string().min(50).max(190).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    bodyArea: z.enum(bodyAreas),
    study: z.enum(studies),
    author: reference('team'),
    routineMinutes: text(),
    equipment: text(),
    keyTakeaways: z.array(text()).length(3),
    draft: z.boolean().default(false),
  }),
});

/** Multi-session packs & gift vouchers on /book/. `id` matches site.payments.links keys. */
const packages = defineCollection({
  loader: json('packages'),
  schema: z.object({
    id: z.string(),
    name: text(),
    sessions: z.number().int().positive(),
    price: z.number().positive(),
    savingsNote: text(),
    validity: text(),
    summary: text(),
    perks: z.array(text()).min(3).max(5),
    ctaLabel: text(),
    featured: z.boolean().default(false),
    kind: z.enum(['package', 'voucher']).default('package'),
    order: z.number().int(),
  }),
});

/** Triage body-and-goal regions from src/content/triage.json. */
const triageRegions = defineCollection({
  loader: file('src/content/triage.json', {
    parser: (raw) => {
      const parsed = JSON.parse(raw) as { regions: Record<string, unknown>[] };
      return parsed.regions.map((r, i) => ({ ...r, position: i }));
    },
  }),
  schema: z.object({
    id: z.string(),
    position: z.number().int(),
    label: text(),
    shortTag: text(),
    promptNote: text(),
    treatment: reference('treatments'),
    checklist: z.array(text()).length(3),
    mapHotspot: z.object({
      cx: z.number(),
      cy: z.number(),
      r: z.number(),
    }),
  }),
});

/** Coverage tiers for the out-of-pocket fee estimator in src/content/triage.json. */
const coverageTiers = defineCollection({
  loader: file('src/content/triage.json', {
    parser: (raw) => {
      const parsed = JSON.parse(raw) as { coverageTiers: Record<string, unknown>[] };
      return parsed.coverageTiers.map((c, i) => ({ ...c, position: i }));
    },
  }),
  schema: z.object({
    id: z.string(),
    position: z.number().int(),
    label: text(),
    shortLabel: text(),
    coverageRate: z.number().min(0).max(1),
    note: text(),
  }),
});

/** Patient FAQs shown on / and /book/. */
const faq = defineCollection({
  loader: file('src/content/faq.json', {
    parser: (raw) => (JSON.parse(raw) as Record<string, unknown>[]).map((item, i) => ({ ...item, id: `faq-${i + 1}`, position: i })),
  }),
  schema: z.object({
    id: z.string(),
    position: z.number().int(),
    question: text(),
    answer: text(),
    on: z.array(z.enum(['home', 'book'])).min(1),
  }),
});

/** Legal & policy pages → /privacy/, /terms/, /refund/ */
const legal = defineCollection({
  loader: md('legal'),
  schema: z.object({
    title: text(),
    description: z.string().min(45).max(190).transform(typo),
    updated: z.coerce.date(),
  }),
});

export const collections = {
  treatments,
  team,
  guides,
  packages,
  triageRegions,
  coverageTiers,
  faq,
  legal,
};
