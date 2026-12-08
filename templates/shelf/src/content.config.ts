// Content collections: every repeatable thing on the site is a file in src/content/.
// Add a product = add one .md file to src/content/products/. The schemas below
// check every field at build time and tell you exactly which file is wrong.
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { FORMS, CLAYS } from './lib/pottery';

const md = (dir: string) => glob({ base: `./src/content/${dir}`, pattern: '**/[^_]*.md' });
const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Use a 6-digit hex colour like #A3B4B1');
const flag = z.boolean().default(false);

const review = z.object({
  name: z.string(),
  place: z.string(),
  rating: z.number().int().min(1).max(5),
  date: z.coerce.date(),
  text: z.string(),
  highlight: flag, // true = can appear on the home page
});

export const collections = {
  // Shop categories → /shop/<id>/   (src/content/categories.json)
  categories: defineCollection({
    loader: file('./src/content/categories.json'),
    schema: z.object({
      title: z.string(),
      blurb: z.string(),
      order: z.number().default(0),
      // drawing used on the category row
      art: z.object({ form: z.enum(FORMS), glaze: z.string() }),
    }),
  }),

  // Glazes, or any colour/finish option (src/content/glazes.json).
  // Each product lists the ids it comes in.
  glazes: defineCollection({
    loader: file('./src/content/glazes.json'),
    schema: z.object({
      name: z.string(),
      code: z.string(),
      surface: z.enum(['gloss', 'satin', 'matte']),
      color: hex,
      edge: hex, // where the glaze thins on rims
      inside: hex, // inside of open forms
      note: z.string(),
      behaviour: z.string(),
    }),
  }),

  // Products → /products/<file name>/
  products: defineCollection({
    loader: md('products'),
    schema: z.object({
      title: z.string(),
      category: reference('categories'),
      price: z.number().positive(),
      summary: z.string().max(220),
      glazes: z.array(reference('glazes')).min(1),
      // Built-in drawing. Leave it out and add `photos` to use your own pictures.
      form: z.enum(FORMS).optional(),
      clay: z.enum(CLAYS).default('buff'),
      // where the glaze stops, as a share of the height (0 = bottom)
      glazeLine: z.number().min(0).max(0.9).optional(),
      photos: z.array(z.object({ src: z.string(), alt: z.string(), glaze: z.string().optional() })).default([]),
      sizes: z.array(z.object({ label: z.string(), price: z.number().positive() })).default([]),
      dimensions: z.object({
        height: z.number(),
        width: z.number(),
        capacity: z.number().optional(),
        weight: z.number().optional(),
      }),
      specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      firing: z.number().int().optional(),
      made: z.number().int().min(0),
      left: z.number().int().min(0),
      featured: flag,
      isNew: flag,
      order: z.number().default(100),
      // Optional direct payment link for this one product.
      buyUrl: z.url().optional(),
      reviews: z.array(review).default([]),
    }),
  }),

  // Journal → /journal/<file name>/
  journal: defineCollection({
    loader: md('journal'),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      author: z.string(),
      // cover drawing: up to four pieces standing together
      still: z.array(z.object({ form: z.enum(FORMS), glaze: z.string() })).min(1).max(4),
      products: z.array(reference('products')).default([]),
      draft: flag,
    }),
  }),

  // Help center → /help/<file name>/
  help: defineCollection({
    loader: md('help'),
    schema: z.object({
      title: z.string(),
      summary: z.string(),
      topic: z.string(),
      order: z.number().default(0),
    }),
  }),

  // About, contact and policy pages. Policy pages (kind: policy) get /<file name>/.
  pages: defineCollection({
    loader: md('pages'),
    schema: z.object({
      title: z.string(),
      summary: z.string(),
      kind: z.enum(['policy', 'page']).default('policy'),
      updated: z.coerce.date().optional(),
      facts: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      people: z.array(z.object({ name: z.string(), role: z.string(), bio: z.string() })).default([]),
    }),
  }),
};
