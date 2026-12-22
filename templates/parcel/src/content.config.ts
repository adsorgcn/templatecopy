/**
 * Content collections for the Parcel architectural real-estate & space-leasing template.
 * Each collection validates frontmatter at build time so broken references or missing
 * measurements are caught immediately during `npm run build`.
 */
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

export const floorplanArchetypes = [
  'sawtooth-loft',
  'garden-maisonette',
  'corner-duplex',
  'through-apartment',
  'terrace-lateral',
  'courtyard-mews',
  'atelier-studio',
] as const;

export const elevationArchetypes = [
  'warehouse',
  'townhouse',
  'courtyard-frame',
  'modernist-villa',
] as const;

export const mapVariants = ['canal', 'hill', 'wharf', 'observatory'] as const;
export const portraitVariants = ['compass', 'arch', 'cantilever', 'grid'] as const;
export const diagramVariants = ['winter-sun', 'sqm-audit', 'timber-acoustic', 'structural-span'] as const;

const md = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.md' });
const json = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.json' });

/** Property listings -> /listings/<slug>/ */
const listings = defineCollection({
  loader: md('listings'),
  schema: z.object({
    lotCode: z.string(),
    title: text(),
    summary: z.string().min(40).max(220).transform(typo),
    tenure: z.enum(['sale', 'rent', 'sold']),
    useType: z.enum(['Residential', 'Commercial Studio', 'Live-Work']),
    district: reference('districts'),
    street: text(),
    price: z.number().positive(),
    areaSqm: z.number().positive(),
    outdoorSqm: z.number().min(0).default(0),
    outdoorKind: text().default('None'),
    rooms: z.number().int().positive(),
    bedrooms: z.number().int().min(0),
    bathrooms: z.number().int().positive(),
    ceilingHeightM: z.number().positive(),
    floorLabel: text(),
    yearBuiltOrConverted: text(),
    aspectDegrees: z.number().min(0).max(359),
    energyRating: z.enum(['A', 'B', 'C', 'D']),
    serviceChargeMonthly: z.number().min(0).default(0),
    tenureDetail: text(),
    openHouse: text().optional(),
    soldNote: text().optional(),
    floorplan: z.enum(floorplanArchetypes),
    elevation: z.enum(elevationArchetypes),
    agent: reference('agents'),
    featured: z.boolean().default(false),
    heroShowcase: z.boolean().default(false),
    order: z.number().int().default(100),
    roomSchedule: z
      .array(
        z.object({
          name: text(),
          dimensions: z.string(),
          sqm: z.number().positive(),
          orientation: z.string(),
          notes: text(),
        }),
      )
      .min(3),
    highlights: z.array(text()).min(3).max(6),
  }),
});

/** Neighbourhood & district guides -> /districts/<slug>/ */
const districts = defineCollection({
  loader: md('districts'),
  schema: z.object({
    code: z.string(),
    name: text(),
    tagline: text(),
    summary: z.string().min(40).max(220).transform(typo),
    medianSqmSale: z.number().positive(),
    medianSqmRent: z.number().positive(),
    yoyChange: z.string(),
    era: text(),
    ceilingTypical: z.string(),
    transitMinutes: z.number().int().positive(),
    transitStation: text(),
    greenSpace: text(),
    dominantStock: text(),
    mapVariant: z.enum(mapVariants),
    landmarks: z
      .array(
        z.object({
          name: text(),
          kind: text(),
          walkMinutes: z.number().int().positive(),
        }),
      )
      .min(3),
    order: z.number().int().default(10),
  }),
});

/** Architectural brokers & surveyors -> /agents/ */
const agents = defineCollection({
  loader: json('agents'),
  schema: z.object({
    code: z.string(),
    name: text(),
    role: text(),
    background: text(),
    specialtyDistricts: z.array(reference('districts')).min(1),
    languages: z.array(text()).min(1),
    email: z.email(),
    phone: z.string(),
    licenseCode: z.string(),
    portraitVariant: z.enum(portraitVariants),
    order: z.number().int().default(10),
  }),
});

/** Editorial architectural & buying guides -> /journal/<slug>/ */
const journal = defineCollection({
  loader: md('journal'),
  schema: z.object({
    title: text(),
    description: z.string().min(45).max(210).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('agents'),
    category: z.enum(['Daylight & Orientation', 'Valuation & $/m²', 'Building Fabric', 'Planning & Structure']),
    diagram: z.enum(diagramVariants),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** Policy pages -> /privacy/, /terms/, /refund/ */
const legal = defineCollection({
  loader: md('legal'),
  schema: z.object({
    title: text(),
    description: z.string().min(30).max(200).transform(typo),
    updated: z.coerce.date(),
  }),
});

export const collections = {
  listings,
  districts,
  agents,
  journal,
  legal,
};
