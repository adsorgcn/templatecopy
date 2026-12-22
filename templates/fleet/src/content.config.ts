/**
 * Content collections for the Fleet (Grandtour) template.
 * Every vehicle/vessel, multi-day touring route, dispatch essay, seasonal club pass,
 * depot crew principal and charter policy lives in src/content/.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

/** Six orthographic side-elevation silhouettes rendered by src/components/VehicleProfileSvg.astro. */
export const vehicleProfiles = [
  'coupe',
  'ewagon',
  'camper',
  'roadster',
  'daycruiser',
  'suv',
] as const;

/** Four showroom filter categories on /fleet/. */
export const fleetCategories = [
  'Land Touring',
  'Electric Wagons',
  'Overland Campers',
  'Coastal Cruisers',
] as const;

/** Four interactive Fleet Class groups inside CharterTariffCalc.astro. */
export const calculatorClasses = [
  'Grand Tourer Coupe',
  'Electric Alpine Wagon',
  'Overland Camper',
  '42ft Coastal Cruiser',
] as const;

/** Geometric emblem motifs for crew cards on /about/ and /journal/ bylines. */
export const crewEmblems = ['caliper', 'compass', 'propeller', 'chrono'] as const;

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

/** Vehicles & coastal vessels → /fleet/ and /fleet/<slug>/ */
const vehicles = defineCollection({
  loader: md('vehicles'),
  schema: z.object({
    code: text(),
    name: text(),
    coachbuilder: text(),
    category: z.enum(fleetCategories),
    fleetClass: z.enum(calculatorClasses),
    profile: z.enum(vehicleProfiles),
    isMarine: z.boolean().default(false),
    tagline: text(),
    summary: z.string().min(50).max(210).transform(typo),
    dailyRate: z.number().int().positive(),
    securityHold: z.number().int().positive(),
    minDriverAge: z.number().int().min(21),
    licenceReq: text(),
    depots: z.array(text()).min(1),
    dimensions: z.object({
      loaLabel: text(),
      loaValue: text(),
      spanLabel: text(),
      spanValue: text(),
      energyLabel: text(),
      energyValue: text(),
      capacityLabel: text(),
      capacityValue: text(),
    }),
    quickStats: z.object({
      occupants: text(),
      luggageLitres: z.number().int().nonnegative(),
      luggageNote: text(),
      rangeOrCruise: text(),
      powertrain: text(),
    }),
    specs: z
      .array(
        z.object({
          group: text(),
          label: text(),
          value: text(),
        }),
      )
      .min(6),
    handoverChecklist: z.array(text()).min(5),
    featured: z.boolean().default(true),
    order: z.number().default(100),
  }),
});

/** Curated multi-day driving & coastal cruising routes → /routes/ */
const routes = defineCollection({
  loader: md('routes'),
  schema: z.object({
    code: text(),
    title: text(),
    region: text(),
    medium: z.enum(['Alpine Asphalt', 'High-Power EV Corridor', 'Overland Track & Fjord', 'Coastal Sea-Lane']),
    summary: z.string().min(50).max(220).transform(typo),
    recommendedVehicle: reference('vehicles'),
    days: z.number().int().positive(),
    totalDistance: text(),
    peakElevationOrDepth: text(),
    bestSeason: text(),
    startDepot: text(),
    finishDepot: text(),
    waypoints: z
      .array(
        z.object({
          leg: text(),
          fromTo: text(),
          distance: text(),
          elevationOrSea: text(),
          stopType: text(),
          notes: text(),
        }),
      )
      .min(4),
    order: z.number().default(100),
  }),
});

/** Field & route dispatch essays → /journal/, /journal/<slug>/ and /journal/rss.xml */
const journal = defineCollection({
  loader: md('journal'),
  schema: z.object({
    title: text(),
    description: z.string().min(50).max(210).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('crew'),
    vehicleRef: reference('vehicles').optional(),
    tags: z.array(text()).default([]),
    profile: z.enum(vehicleProfiles).default('coupe'),
    dispatchNo: text(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** Seasonal kilometer & charter member passes → /club/ (`id` matches site.payments.links) */
const passes = defineCollection({
  loader: json('passes'),
  schema: z.object({
    id: z.string(),
    code: text(),
    name: text(),
    seasonWindow: text(),
    blurb: text(),
    price: z.number().int().positive(),
    unit: text(),
    allowanceSummary: text(),
    perks: z.array(text()).min(4),
    cta: text(),
    featured: z.boolean().default(false),
    order: z.number(),
  }),
});

/** Comparison matrix rows on /club/ */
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
    on: z.array(z.enum(['home', 'club', 'reserve'])),
  }),
});

/** Coachworks principals, master technicians & fleet captains → /about/ and journal bylines */
const crew = defineCollection({
  loader: json('crew'),
  schema: z.object({
    name: text(),
    role: text(),
    depot: text(),
    credential: text(),
    yearsActive: z.number().int(),
    emblem: z.enum(crewEmblems).default('caliper'),
    bio: text(),
    order: z.number().default(100),
  }),
});

/** Charter policies → /privacy/, /terms/, /refund/ */
const legal = defineCollection({
  loader: md('legal'),
  schema: z.object({
    code: text(),
    title: text(),
    description: z.string().min(45).max(200).transform(typo),
    updated: z.coerce.date(),
  }),
});

export const collections = {
  vehicles,
  routes,
  journal,
  passes,
  compare,
  faq,
  crew,
  legal,
};
