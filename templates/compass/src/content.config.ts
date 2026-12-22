/**
 * Content collections for the Compass boutique expedition outfitter template.
 * Every route, 2027 departure, expedition leader, dispatch essay, booking tariff,
 * interactive elevation scrubber profile, FAQ and policy lives under src/content/.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

/** Cartographic motifs rendered by src/components/TopoMapSvg.astro. */
export const topoMotifs = [
  'alpine-pass',
  'fjord-crest',
  'granite-cirque',
  'coastal-headland',
  'timber-valley',
  'basalt-mesa',
] as const;

export const routeDisciplines = [
  'Alpine Ridge',
  'Coastal & Fjord',
  'Pass Cycling',
  'Volcanic & Winter',
] as const;

export const departureStatuses = ['Open', '2 Berths Left', 'Waitlist'] as const;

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

/** 6 Guided Multi-Day Expeditions → /expeditions/ and /expeditions/<slug>/ */
const expeditions = defineCollection({
  loader: md('expeditions'),
  schema: z.object({
    code: text(),
    title: text(),
    subtitle: text(),
    summary: z.string().min(45).max(220).transform(typo),
    region: text(),
    coordinates: text(),
    discipline: z.enum(routeDisciplines),
    durationDays: z.number().int().min(4).max(14),
    distanceKm: z.number().positive(),
    maxElevationM: z.number().int().positive(),
    totalAscentM: z.number().int().positive(),
    groupCap: z.number().int().min(4).max(12).default(8),
    grade: text(),
    tariff: z.number().int().positive(),
    deposit: z.number().int().positive(),
    baseWeightKg: z.number().positive(),
    motif: z.enum(topoMotifs),
    leader: reference('leaders'),
    featured: z.boolean().default(true),
    order: z.number().default(100),
    departureDates: z.array(text()).min(1),
    inclusions: z.array(text()).min(3),
    kitBreakdown: z
      .array(
        z.object({
          category: text(),
          grams: z.number().int().positive(),
          items: text(),
        }),
      )
      .length(4),
    stages: z
      .array(
        z.object({
          day: text(),
          title: text(),
          distanceKm: z.number().positive(),
          ascentM: z.number().int().nonnegative(),
          descentM: z.number().int().nonnegative(),
          refuge: text(),
          altitudeM: z.number().int().nonnegative(),
          terrain: text(),
          note: text(),
        }),
      )
      .min(6),
  }),
});

/** 12 Scheduled 2027 Departures → /calendar/ and route detail tables */
const departures = defineCollection({
  loader: list('src/content/departures.json'),
  schema: z.object({
    position: z.number(),
    id: z.string(),
    expedition: reference('expeditions'),
    season: text(),
    startDate: z.coerce.date(),
    endDate: z.coerce.date(),
    openBerths: z.number().int().min(0).max(8),
    groupCap: z.number().int().default(8),
    leader: reference('leaders'),
    tariff: z.number().int().positive(),
    status: z.enum(departureStatuses),
    rendezvous: text(),
  }),
});

/** 4 Mountain & Coastal Expedition Leaders → /guides/ and dispatch bylines */
const leaders = defineCollection({
  loader: list('src/content/leaders.json'),
  schema: z.object({
    position: z.number(),
    id: z.string(),
    name: text(),
    role: text(),
    homeRange: text(),
    coordinates: text(),
    azimuthDeg: z.number().int().min(0).max(359),
    bearingLabel: text(),
    seasonsLed: z.number().int().positive(),
    firstAidHours: z.number().int().positive(),
    certifications: z.array(text()).min(2),
    languages: z.array(text()).min(2),
    specialty: text(),
    bio: text(),
    order: z.number().default(100),
  }),
});

/** 4 Field Notes Dispatch Essays → /field-notes/, /field-notes/<slug>/ and /field-notes/rss.xml */
const fieldNotes = defineCollection({
  loader: md('field-notes'),
  schema: z.object({
    code: text(),
    title: text(),
    description: z.string().min(50).max(210).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('leaders'),
    coordinates: text(),
    elevationBand: text(),
    tags: z.array(text()).default([]),
    motif: z.enum(topoMotifs).default('alpine-pass'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** Interactive Day 01–08 Elevation Profile Scrubber & Season/Pack-Weight Calibrator data */
const scrubberRoutes = defineCollection({
  loader: list('src/content/scrubber-routes.json'),
  schema: z.object({
    position: z.number(),
    id: z.string(),
    label: text(),
    expeditionSlug: z.string(),
    coordinates: text(),
    grade: text(),
    maxElevationM: z.number().int().positive(),
    treelineM: z.number().int().nonnegative(),
    totalDistanceKm: z.number().positive(),
    stages: z
      .array(
        z.object({
          day: text(),
          title: text(),
          distanceKm: z.number().positive(),
          ascentM: z.number().int().nonnegative(),
          descentM: z.number().int().nonnegative(),
          refuge: text(),
          altitudeM: z.number().int().nonnegative(),
          terrain: text(),
          note: text(),
        }),
      )
      .length(8),
    seasons: z
      .array(
        z.object({
          id: z.enum(['june-snowline', 'august-dry-ridge', 'october-larch']),
          label: z.enum(['June Snowline', 'August Dry Ridge', 'October Larch']),
          dates: text(),
          baseWeightKg: z.number().positive(),
          openBerths: z.number().int().min(0).max(8),
          groupCap: z.number().int().default(8),
          tariff: z.number().int().positive(),
          conditionsNote: text(),
          kitShares: z
            .array(
              z.object({
                label: text(),
                grams: z.number().int().positive(),
              }),
            )
            .length(4),
          mandatoryAddons: z.array(text()).min(2),
        }),
      )
      .length(3),
  }),
});

/** Berth deposit & private charter tiers on /book/ (ids match site.payments.links) */
const tariffs = defineCollection({
  loader: list('src/content/tariffs.json'),
  schema: z.object({
    position: z.number(),
    id: z.string(),
    code: text(),
    name: text(),
    price: z.number().int().positive(),
    unit: text(),
    summary: text(),
    termsNote: text(),
    includes: z.array(text()).min(3),
    ctaLabel: text(),
    featured: z.boolean().default(false),
  }),
});

/** Native <details> FAQ items + FAQPage JSON-LD */
const faq = defineCollection({
  loader: list('src/content/faq.json'),
  schema: z.object({
    position: z.number(),
    question: text(),
    answer: text(),
    on: z.array(z.enum(['home', 'book'])),
  }),
});

/** Legal & mountain rerouting policies → /privacy/, /terms/, /refund/ */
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
  expeditions,
  departures,
  leaders,
  'field-notes': fieldNotes,
  scrubberRoutes,
  tariffs,
  faq,
  legal,
};
