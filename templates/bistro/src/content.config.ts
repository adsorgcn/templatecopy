/**
 * Content collections for the bistro template.
 *
 * - Menu dishes & cellar pours live in src/content/dishes.json and pours.json.
 * - Pantry goods, experience tickets and team members are one .json file each.
 * - Kitchen journal dispatches and legal policies are Markdown (.md) files.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

/** Engraved SVG illustrations rendered by src/components/Woodcut.astro. */
export const woodcuts = [
  'hearth-fire',
  'wine-carafe',
  'country-loaf',
  'artichoke',
  'fig-branch',
  'cheese-wheel',
] as const;

export const dietTags = ['vegetarian', 'vegan', 'gf', 'df'] as const;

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

/** Seasonal dishes for Evening Hearth & Sunday Lunch. */
const dishes = defineCollection({
  loader: list('src/content/dishes.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    menu: z.enum(['evening', 'sunday']),
    course: z.enum(['small', 'hearth', 'sweet']),
    name: text(),
    notes: text(),
    price: z.number().positive(),
    heroFeatured: z.boolean().default(false),
    heroPreselected: z.boolean().default(false),
    nativeDiet: z.array(z.enum(dietTags)).default([]),
    adaptations: z
      .object({
        vegetarian: text().optional(),
        vegan: text().optional(),
        gf: text().optional(),
        df: text().optional(),
      })
      .default({}),
    allergens: text(),
    pairingId: z.string(),
    zeroProofPairingId: z.string(),
  }),
});

/** Cellar wines by the glass/bottle & house-fermented zero-proof pours. */
const pours = defineCollection({
  loader: list('src/content/pours.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    category: z.enum(['sparkling-white', 'skin-red', 'sweet-digestif', 'zero-proof']),
    name: text(),
    grower: text(),
    vintage: text(),
    pourSize: text(),
    glassPrice: z.number().positive(),
    bottlePrice: z.number().positive().nullable().default(null),
    zeroProof: z.boolean().default(false),
    vegan: z.boolean().default(true),
    heroFeatured: z.boolean().default(false),
    notes: text(),
  }),
});

/** Morning bakery window loaves, jars & gift hampers → /pantry/ */
const pantry = defineCollection({
  loader: json('pantry'),
  schema: z.object({
    name: text(),
    category: z.enum(['Morning Loaves', 'Jars & Ferments', 'Gift Hampers']),
    weight: text(),
    price: z.number().positive(),
    schedule: text(),
    summary: text(),
    ingredients: text(),
    allergens: text(),
    storage: text(),
    woodcut: z.enum(woodcuts),
    paymentKey: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

/** Tasting counter tickets, Sunday Supper seats & gift cards → /reserve/#tickets */
const tickets = defineCollection({
  loader: json('tickets'),
  schema: z.object({
    name: text(),
    subtitle: text(),
    price: z.number().positive(),
    unit: text(),
    when: text(),
    includes: z.array(text()).min(2),
    paymentKey: z.string(),
    woodcut: z.enum(woodcuts),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

/** Culinary, bakery, cellar & dining room team → /about/ & journal bylines */
const team = defineCollection({
  loader: json('team'),
  schema: z.object({
    name: text(),
    role: text(),
    station: text(),
    bio: text(),
    order: z.number().default(100),
  }),
});

/** Regional farms, grain mills & small-boat fisheries ledger → /about/ */
const producers = defineCollection({
  loader: list('src/content/producers.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    name: text(),
    steward: text(),
    distance: text(),
    harvest: text(),
    season: text(),
  }),
});

/** Kitchen & Cellar Journal → /journal/<slug>/ */
const journal = defineCollection({
  loader: md('journal'),
  schema: z.object({
    title: text(),
    description: z.string().min(40).max(200).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('team'),
    category: z.enum(['Grain & Hearth', 'Wood & Fire', 'Zero-Proof Craft', 'Cellar Notes']),
    woodcut: z.enum(woodcuts),
    relatedDishes: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** Legal & house refund policies → /privacy/ /terms/ /refund/ */
const legal = defineCollection({
  loader: md('legal'),
  schema: z.object({
    title: text(),
    description: z.string().min(30).max(200).transform(typo),
    updated: z.coerce.date(),
  }),
});

export const collections = {
  dishes,
  pours,
  pantry,
  tickets,
  team,
  producers,
  journal,
  legal,
};
