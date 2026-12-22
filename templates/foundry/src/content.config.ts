/**
 * Content collections schema for the `foundry` template.
 * Validates all digital products, EULA matrix rules, FAQs, journal essays,
 * studio principals and legal policies at build time.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

export const catalogCategories = ['Typefaces', 'Icon Sets', 'Astro/UI Kits'] as const;
export const specimenModes = ['serif', 'grotesk', 'mono', 'icons'] as const;
export const artVariants = [
  'bezier-a',
  'gantry-g',
  'mono-cell',
  'keyline-24',
  'wayfinder',
  'folio-wire',
  'ledger-wire',
  'poster-sheet',
] as const;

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

/** 8 Digital goods in src/content/catalog/*.md -> /catalog/<slug>/ */
const catalog = defineCollection({
  loader: md('catalog'),
  schema: z.object({
    title: text(),
    category: z.enum(catalogCategories),
    price: z.number().positive(),
    summary: z.string().min(45).max(210).transform(typo),
    tagline: text(),
    specimenMode: z.enum(specimenModes),
    artVariant: z.enum(artVariants),
    sampleText: z.string().min(10),
    formats: z.array(z.string()).min(2),
    itemCount: text(),
    packageSize: z.string(),
    version: z.coerce.string(),
    released: z.coerce.date(),
    axes: text(),
    features: z.array(z.string()).min(3),
    freeTrial: z.boolean().default(false),
    featured: z.boolean().default(false),
    order: z.number().int().positive(),
    paymentKey: z.string(),
    specs: z.array(z.object({ label: text(), value: text() })).min(4),
    changelog: z
      .array(
        z.object({
          version: z.coerce.string(),
          date: z
            .union([z.string(), z.date()])
            .transform((d) => (d instanceof Date ? d.toISOString().slice(0, 10) : d)),
          note: text(),
        }),
      )
      .min(2),
  }),
});

/** 5-rule plain-English perpetual EULA matrix -> / and /licensing/ */
const eula = defineCollection({
  loader: list('src/content/eula.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    ruleNumber: z.string(),
    title: text(),
    scope: text(),
    canDo: z.array(text()).min(2),
    cannotDo: z.array(text()).min(1),
    plainNote: text(),
  }),
});

/** FAQ items -> /, /pass/ and /licensing/ */
const faq = defineCollection({
  loader: list('src/content/faq.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    question: text(),
    answer: text(),
    on: z.array(z.enum(['home', 'pass', 'licensing'])),
  }),
});

/** Specimen & craft essays -> /journal/<slug>/ */
const journal = defineCollection({
  loader: md('journal'),
  schema: z.object({
    title: text(),
    description: z.string().min(50).max(200).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('team'),
    codepoint: z.string(),
    artVariant: z.enum(artVariants),
    readingNote: text(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** Foundry principals -> /about/ and journal authors */
const team = defineCollection({
  loader: json('team'),
  schema: z.object({
    name: text(),
    role: text(),
    desk: text(),
    bio: text(),
    specialty: text(),
    order: z.number().default(100),
  }),
});

/** Legal & policy documents -> /privacy/, /terms/, /refund/ */
const legal = defineCollection({
  loader: md('legal'),
  schema: z.object({
    title: text(),
    description: z.string().min(45).max(200).transform(typo),
    updated: z.coerce.date(),
  }),
});

export const collections = {
  catalog,
  eula,
  faq,
  journal,
  team,
  legal,
};
