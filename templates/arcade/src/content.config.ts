import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const dioramaKind = z.enum([
  'lock-station',
  'bell-tower',
  'cast-ivo',
  'cast-senna',
  'escapement',
  'hydrophone',
]);

const tideShiftSchema = z.object({
  shiftTime: z.string(),
  waterLevel: z.string(),
  accessState: z.string(),
  alibiOrReading: z.string(),
  clueUnlocked: z.string(),
});

const world = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/world' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    category: z.enum(['Locations', 'Cast', 'Contraptions']),
    roleOrDeck: z.string(),
    summary: z.string(),
    coordinates: z.string(),
    diorama: dioramaKind,
    lowTide: tideShiftSchema,
    highTide: tideShiftSchema,
    order: z.number().int(),
  }),
});

const editions = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/editions' }),
  schema: z.object({
    id: z.string(),
    code: z.string(),
    name: z.string(),
    subtitle: z.string(),
    price: z.number(),
    format: z.string(),
    deliveryNote: z.string(),
    badge: z.string(),
    includes: z.array(z.string()).min(3),
    ctaLabel: z.string(),
    featured: z.boolean().default(false),
    order: z.number().int(),
  }),
});

const devlog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/devlog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().min(30),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    dispatchCode: z.string(),
    author: z.string(),
    authorRole: z.string(),
    readingTime: z.string(),
    diorama: dioramaKind,
    tags: z.array(z.string()).min(1),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const press = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/press' }),
  schema: z.object({
    id: z.string(),
    code: z.string(),
    title: z.string(),
    usageHint: z.string(),
    copyText: z.string(),
    order: z.number().int(),
  }),
});

const faq = defineCollection({
  loader: file('./src/content/faq.json'),
  schema: z.object({
    id: z.string(),
    category: z.enum([
      'Gameplay & Accessibility',
      'Platforms & DRM-Free',
      'Collector Box & Shipping',
      'Press & Streaming',
    ]),
    question: z.string(),
    answer: z.string(),
    on: z.array(z.enum(['home', 'editions', 'press', 'faq'])).min(1),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    description: z.string().min(25),
    updated: z.string(),
  }),
});

export const collections = {
  world,
  editions,
  devlog,
  press,
  faq,
  legal,
};
