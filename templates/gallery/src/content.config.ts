/**
 * Content collections for the Gallery kunsthalle & limited-edition print room template.
 * Each block defines one folder or JSON ledger inside src/content/.
 * Add an exhibition, editioned work, curatorial essay, curator, patron tier or policy
 * by copying an existing file in the same folder and editing its fields.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

/** Generative framed museum compositions rendered by src/components/ArtworkPlate.astro. */
export const artworkPlates = [
  'chromatic-grid',
  'basalt-fold',
  'meridian-arc',
  'paper-relief',
  'eclipse-study',
  'vertical-cadence',
] as const;

/** Architectural colophon stamps rendered for curatorial & conservation staff. */
export const curatorGeometries = ['skylight', 'plinth', 'meridian', 'folio'] as const;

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

/** Exhibitions programme → /exhibitions/ and /exhibitions/<slug>/ */
const exhibitions = defineCollection({
  loader: md('exhibitions'),
  schema: z.object({
    code: text(),
    title: text(),
    subtitle: text(),
    summary: z.string().min(45).max(220).transform(typo),
    status: z.enum(['Current', 'Upcoming', 'Archive']),
    room: text(),
    startDate: z.coerce.date(),
    endDate: z.coerce.date(),
    openingNote: text(),
    curator: reference('curators'),
    artists: z.array(text()).min(1),
    featuredWorks: z.array(reference('works')).default([]),
    plate: z.enum(artworkPlates),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

/** Numbered print & photography editions → /collection/ and /collection/<slug>/ */
const works = defineCollection({
  loader: md('works'),
  schema: z.object({
    accessionNo: text(),
    title: text(),
    artist: text(),
    artistOrigin: text(),
    year: z.number().int(),
    medium: text(),
    paperSpec: text(),
    widthCm: z.number().positive(),
    heightCm: z.number().positive(),
    dimensions: text(),
    editionTotal: z.number().int().positive(),
    editionAvailable: z.number().int().nonnegative(),
    artistProofs: z.number().int().default(2),
    price: z.number().int().positive(),
    paymentKey: z.string(),
    plate: z.enum(artworkPlates),
    room: text(),
    category: z.enum(['Photogram & Light', 'Screenprint & Grid', 'Stone & Monotype', 'Embossed Relief']),
    defaultFrame: z.enum(['unframed', 'oak', 'aluminium']).default('oak'),
    summary: z.string().min(45).max(220).transform(typo),
    provenance: text(),
    featured: z.boolean().default(true),
    order: z.number().default(100),
  }),
});

/** Curatorial & conservation essays → /essays/, /essays/<slug>/ and /essays/rss.xml */
const essays = defineCollection({
  loader: md('essays'),
  schema: z.object({
    folioNo: text(),
    title: text(),
    description: z.string().min(50).max(210).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('curators'),
    discipline: z.enum([
      'Curatorial Architecture',
      'Paper Conservation',
      'Exhibition Typography',
      'Print Publishing',
    ]),
    tags: z.array(text()).default([]),
    plate: z.enum(artworkPlates).default('paper-relief'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** Curatorial & conservation team → /about/ and essay bylines */
const curators = defineCollection({
  loader: json('curators'),
  schema: z.object({
    name: text(),
    role: text(),
    department: text(),
    yearsAtKunsthalle: z.number().int(),
    geometry: z.enum(curatorGeometries).default('skylight'),
    bio: text(),
    order: z.number().default(100),
  }),
});

/** Patron & Collector Circle tiers → /membership/ (`paymentKey` maps to site.payments.links) */
const tiers = defineCollection({
  loader: json('tiers'),
  schema: z.object({
    id: z.string(),
    paymentKey: z.string(),
    code: text(),
    name: text(),
    price: z.number().int().positive(),
    cadence: text(),
    taxDeductible: text(),
    blurb: text(),
    benefits: z.array(text()).min(4),
    cta: text(),
    featured: z.boolean().default(false),
    order: z.number(),
  }),
});

/** Native <details> FAQ items + FAQPage JSON-LD */
const faq = defineCollection({
  loader: list('src/content/faq.json'),
  schema: z.object({
    position: z.number(),
    question: text(),
    answer: text(),
    on: z.array(z.enum(['membership', 'visit', 'collection'])),
  }),
});

/** Policies → /privacy/, /terms/, /refund/ */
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
  exhibitions,
  works,
  essays,
  curators,
  tiers,
  faq,
  legal,
};
