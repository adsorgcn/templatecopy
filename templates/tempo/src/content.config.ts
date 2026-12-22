/**
 * Content collections for the Tempo athletic club & reformer studio template.
 * Each block defines one folder or JSON schedule ledger inside src/content/.
 * Add a training program, coach, journal essay, membership tier or policy by copying
 * an existing file in the same folder and editing its fields.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

/** Architectural court & apparatus technical vector plates rendered by StudioPlate.astro. */
export const studioPlates = [
  'barbell-rack',
  'reformer-carriage',
  'hr-cadence',
  'floor-bays',
  'kettlebell-arc',
  'contrast-breath',
] as const;

/** Training modalities shared across programs and the 7-day timetable filter. */
export const modalities = [
  'Barbell Strength',
  'Reformer Mobility',
  'Zone-2 Conditioning',
  'Recovery Lab',
] as const;

/** Apparatus bays across the training house floor. */
export const bays = ['Bay A', 'Bay B', 'Bay C', 'Bay D'] as const;

/** Timetable filter windows. */
export const timeWindows = [
  'Early 06:00–09:00',
  'Midday 11:30–14:00',
  'Evening 17:00–20:30',
] as const;

/** Geometric coach emblem schematics rendered by CoachEmblem.astro. */
export const coachEmblems = ['barbell', 'carriage', 'erg', 'kettlebell', 'recovery'] as const;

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

/** Six coached training tracks → /programs/ and /programs/<slug>/ */
const programs = defineCollection({
  loader: md('programs'),
  schema: z.object({
    code: text(),
    title: text(),
    tagline: text(),
    summary: z.string().min(45).max(210).transform(typo),
    modality: z.enum(modalities),
    bay: z.enum(bays),
    tempoCode: text(),
    ratio: text(),
    durationMin: z.number().int().positive(),
    level: text(),
    plate: z.enum(studioPlates),
    apparatus: z.array(text()).min(3),
    outcomes: z.array(text()).min(3),
    progression: z
      .array(
        z.object({
          week: text(),
          focus: text(),
          prescription: text(),
        }),
      )
      .min(3),
    order: z.number().default(100),
  }),
});

/** Coaching staff roster → /coaches/ and journal / session references */
const coaches = defineCollection({
  loader: json('coaches'),
  schema: z.object({
    code: text(),
    name: text(),
    role: text(),
    credentials: z.array(text()).min(2),
    specialties: z.array(text()).min(2),
    coachingRatio: text(),
    yearsCoaching: z.number().int().positive(),
    emblem: z.enum(coachEmblems).default('barbell'),
    motto: text(),
    bio: text(),
    order: z.number().default(100),
  }),
});

/** Structured 7-day coached class schedule (18 sessions) → / and /schedule/ */
const sessions = defineCollection({
  loader: list('src/content/sessions.json'),
  schema: z.object({
    position: z.number(),
    id: z.string(),
    day: z.enum(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']),
    dayOrder: z.number().int().min(1).max(7),
    time: z.string(),
    endTime: z.string(),
    window: z.enum(timeWindows),
    title: text(),
    program: reference('programs'),
    modality: z.enum(modalities),
    coach: reference('coaches'),
    coachName: text(),
    bay: z.enum(bays),
    tempo: text(),
    rpe: text(),
    spotsLeft: z.number().int().min(0),
    capacity: z.number().int().positive(),
  }),
});

/** Membership & class-pack tiers → /memberships/ (`id` matches site.payments.links) */
const tiers = defineCollection({
  loader: json('tiers'),
  schema: z.object({
    id: z.string(),
    code: text(),
    name: text(),
    blurb: text(),
    price: z.number().positive(),
    unit: text(),
    perClassNote: text(),
    sessionsIncluded: z.number().int().positive().nullable(),
    topUpRate: z.number().nonnegative().nullable(),
    commitment: text(),
    features: z.array(text()).min(3),
    cta: text(),
    featured: z.boolean().default(false),
    order: z.number(),
  }),
});

/** Comparison matrix rows on /memberships/ */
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
    on: z.array(z.enum(['home', 'memberships', 'schedule'])),
  }),
});

/** Long-form training & recovery essays → /journal/, /journal/<slug>/ and /journal/rss.xml */
const journal = defineCollection({
  loader: md('journal'),
  schema: z.object({
    title: text(),
    description: z.string().min(50).max(200).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('coaches'),
    tags: z.array(text()).default([]),
    plate: z.enum(studioPlates).default('barbell-rack'),
    issueCode: text(),
    readingFocus: text(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** Policies & studio waiver → /privacy/, /terms/, /refund/ */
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
  programs,
  coaches,
  sessions,
  tiers,
  compare,
  faq,
  journal,
  legal,
};
