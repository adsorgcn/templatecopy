/**
 * Content collections for Summit (Gridweek).
 * Each block describes one folder or JSON file under src/content/.
 * To add a speaker, session, pass or dispatch, copy an existing file in that folder,
 * rename it (the filename becomes the URL slug) and edit its fields.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

export const portraitMotifs = [
  'grid-arc',
  'rotor',
  'signal',
  'matrix',
  'crosshair',
  'wave-step',
  'prism',
  'punch',
] as const;

export const tracks = ['Keynote', 'Systems', 'Typography', 'Hardware', 'Workshop'] as const;
export const dayIds = ['day-1', 'day-2', 'day-3'] as const;
export const roomIds = ['stage-a', 'stage-b', 'room-c'] as const;

const list = (path: string) =>
  file(path, {
    parser: (raw) =>
      (JSON.parse(raw) as Record<string, unknown>[]).map((item, i) => ({
        id: String(item.id ?? `row-${i}`),
        ...item,
        position: i,
      })),
  });

const md = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.md' });
const json = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.json' });

/** Speakers → /speakers/<slug>/ */
const speakers = defineCollection({
  loader: md('speakers'),
  schema: z.object({
    name: text(),
    role: text(),
    org: text(),
    city: text(),
    topic: text(),
    serial: z.string(),
    portrait: z.enum(portraitMotifs),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    links: z
      .array(
        z.object({
          label: text(),
          href: z.url(),
        }),
      )
      .default([]),
  }),
});

/** Talks & Workshops → /sessions/<slug>/ and /schedule/ */
const sessions = defineCollection({
  loader: md('sessions'),
  schema: z.object({
    code: z.string(),
    title: text(),
    summary: z.string().min(40).max(220).transform(typo),
    day: z.enum(dayIds),
    start: z.string().regex(/^\d{2}:\d{2}$/),
    end: z.string().regex(/^\d{2}:\d{2}$/),
    room: z.enum(roomIds),
    track: z.enum(tracks),
    level: z.enum(['All levels', 'Intermediate', 'Advanced']).default('All levels'),
    speaker: reference('speakers'),
    requiresWorkshop: z.boolean().default(false),
    seatCap: z.number().int().positive().optional(),
    takeaways: z.array(text()).min(2).max(5),
    featured: z.boolean().default(false),
  }),
});

/** Ticket passes → /tickets/ and homepage pass strip */
const passes = defineCollection({
  loader: json('passes'),
  schema: z.object({
    id: z.string(),
    code: z.string(),
    name: text(),
    badge: text(),
    price: z.number().nonnegative(),
    regularPrice: z.number().positive().optional(),
    unit: text(),
    perSeatNote: text().optional(),
    blurb: text(),
    features: z.array(text()).min(3),
    includesWorkshops: z.boolean().default(false),
    seatsPerPurchase: z.number().int().positive().default(1),
    featured: z.boolean().default(false),
    cta: text(),
    order: z.number(),
  }),
});

/** Pass comparison matrix rows on /tickets/ */
const compare = defineCollection({
  loader: list('src/content/compare.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    group: text(),
    feature: text(),
    values: z.record(z.string(), z.union([z.boolean(), text()])),
  }),
});

/** Current sponsors → /sponsors/ and homepage matrix */
const sponsors = defineCollection({
  loader: list('src/content/sponsors.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    name: text(),
    tier: z.enum(['Keystone', 'Stage', 'Supporter']),
    sector: text(),
    blurb: text(),
    mark: z.enum(['bars', 'orbit', 'frame', 'chevron', 'cross', 'steps', 'diamond', 'grid', 'anvil']),
    href: z.url(),
  }),
});

/** Sponsor prospectus packages for selling next year's slots → /sponsors/#prospectus */
const prospectus = defineCollection({
  loader: list('src/content/prospectus.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    tier: text(),
    code: z.string(),
    price: z.number().positive(),
    slotsTotal: z.number().int().positive(),
    slotsLeft: z.number().int().nonnegative(),
    summary: text(),
    deliverables: z.array(text()).min(3),
  }),
});

/** Event dispatches → /updates/<slug>/ and /updates/rss.xml */
const updates = defineCollection({
  loader: md('updates'),
  schema: z.object({
    code: z.string(),
    title: text(),
    description: z.string().min(45).max(200).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(['Program', 'Tickets', 'Venue', 'Workshops']),
    author: text(),
    draft: z.boolean().default(false),
  }),
});

/** Frequently asked questions */
const faq = defineCollection({
  loader: list('src/content/faq.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    question: text(),
    answer: text(),
    on: z.array(z.enum(['home', 'tickets', 'venue', 'sponsors'])),
  }),
});

/** Privacy, terms & code of conduct, refund & transfers → /privacy/, /terms/, /refund/ */
const legal = defineCollection({
  loader: md('legal'),
  schema: z.object({
    code: z.string(),
    title: text(),
    description: z.string().min(30).transform(typo),
    updated: z.coerce.date(),
  }),
});

export const collections = {
  speakers,
  sessions,
  passes,
  compare,
  sponsors,
  prospectus,
  updates,
  faq,
  legal,
};
