/**
 * Content collections for Harbor.
 * Add or edit rooms in `src/content/rooms/*.md`, seasonal packages in
 * `src/content/offers/*.json`, gift vouchers in `src/content/vouchers/*.json`,
 * dining courses in `src/content/supper.json`, field notes in
 * `src/content/journal/*.md`, and policies in `src/content/legal/*.md`.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

export const ROOM_PLANS = [
  'keepers-loft',
  'jetty-cabin',
  'cliffside-suite',
  'courtyard-room',
  'boathouse-studio',
  'garden-annex',
] as const;

export const SEASONS = ['spring', 'summer', 'autumn', 'winter'] as const;

export const JOURNAL_MOTIFS = ['sauna', 'footpath', 'foraging', 'boat'] as const;

const md = (dir: string) => glob({ base: `./src/content/${dir}`, pattern: '**/[^_]*.md' });
const jsonDir = (dir: string) => glob({ base: `./src/content/${dir}`, pattern: '**/[^_]*.json' });

export const collections = {
  /** Rooms & cabins -> /rooms/<slug>/ */
  rooms: defineCollection({
    loader: md('rooms'),
    schema: z.object({
      title: z.string(),
      roomNumber: z.string(),
      keys: z.number().int().min(1).default(1),
      wing: z.string(),
      planId: z.enum(ROOM_PLANS),
      areaSqm: z.number().positive(),
      dimensions: z.object({
        widthM: z.number().positive(),
        depthM: z.number().positive(),
        ceilingM: z.number().positive(),
      }),
      bed: z.string(),
      occupancy: z.string(),
      maxGuests: z.number().int().min(1),
      aspect: z.string(),
      floorLabel: z.string(),
      dogsWelcome: z.boolean().default(false),
      hasTub: z.boolean().default(false),
      hasStove: z.boolean().default(false),
      rates: z.object({
        spring: z.number().positive(),
        summer: z.number().positive(),
        autumn: z.number().positive(),
        winter: z.number().positive(),
      }),
      summary: z.string().max(220),
      highlightPerk: z.string(),
      amenities: z.array(z.string()).min(3),
      guestNote: z
        .object({
          quote: z.string(),
          guest: z.string(),
          origin: z.string(),
          season: z.string(),
        })
        .optional(),
      order: z.number().int().default(10),
    }),
  }),

  /** Seasonal multi-night stay offers -> /offers/ */
  offers: defineCollection({
    loader: jsonDir('offers'),
    schema: z.object({
      title: z.string(),
      season: z.enum(SEASONS),
      nights: z.number().int().min(2),
      room: reference('rooms'),
      packagePrice: z.number().positive(),
      regularPrice: z.number().positive(),
      validWindow: z.string(),
      tag: z.string(),
      summary: z.string(),
      includes: z.array(z.string()).min(3),
      order: z.number().int().default(10),
    }),
  }),

  /** Gift vouchers -> /offers/#vouchers and /book/?voucher=<id> */
  vouchers: defineCollection({
    loader: jsonDir('vouchers'),
    schema: z.object({
      title: z.string(),
      code: z.string(),
      amount: z.number().positive(),
      validMonths: z.number().int().positive().default(24),
      forGuests: z.string(),
      summary: z.string(),
      deliveryNote: z.string(),
      order: z.number().int().default(10),
    }),
  }),

  /** Dining & sauna sample tables -> /dining/ */
  supper: defineCollection({
    loader: file('./src/content/supper.json'),
    schema: z.object({
      title: z.string(),
      hours: z.string(),
      residentNote: z.string(),
      summary: z.string(),
      order: z.number().int().default(10),
      items: z.array(
        z.object({
          name: z.string(),
          detail: z.string(),
          provenance: z.string(),
        }),
      ),
    }),
  }),

  /** Coastal field & tide journal -> /journal/<slug>/ */
  journal: defineCollection({
    loader: md('journal'),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      author: z.string(),
      season: z.enum(SEASONS),
      readingMinutes: z.number().int().positive(),
      fieldDatum: z.string(),
      coordinates: z.string(),
      motif: z.enum(JOURNAL_MOTIFS),
      relatedRoom: reference('rooms').optional(),
      draft: z.boolean().default(false),
    }),
  }),

  /** Legal & cancellation policies -> /privacy/, /terms/, /refund/ */
  legal: defineCollection({
    loader: md('legal'),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      eyebrow: z.string(),
      updated: z.coerce.date(),
    }),
  }),
};
