import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const diagramEnum = z.enum([
  'token-cascade',
  'state-machine',
  'timetable-grid',
  'camera-dial',
  'edi-pipeline',
]);

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    code: z.string(),
    year: z.string(),
    yearSort: z.number(),
    clientSystem: z.string(),
    title: z.string(),
    summary: z.string(),
    sector: z.string(),
    role: z.string(),
    duration: z.string(),
    outcomeMetric: z.string(),
    outcomeDetail: z.string(),
    diagram: diagramEnum,
    deliverables: z.array(z.string()),
    stack: z.array(z.string()),
    metrics: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
        context: z.string(),
      }),
    ),
    externalSpecUrl: z.url().optional(),
    featured: z.boolean().default(false),
    order: z.number(),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    subtitle: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    readingMin: z.number(),
    category: z.string(),
    tags: z.array(z.string()),
    diagram: diagramEnum,
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    description: z.string(),
    updated: z.string(),
  }),
});

const cv = defineCollection({
  loader: file('./src/content/cv.json'),
  schema: z.object({
    id: z.string(),
    section: z.enum(['experience', 'advisory', 'writing', 'education']),
    period: z.string(),
    org: z.string(),
    role: z.string(),
    location: z.string(),
    summary: z.string(),
    highlights: z.array(z.string()),
    metric: z.string().optional(),
    order: z.number(),
  }),
});

const now = defineCollection({
  loader: file('./src/content/now.json'),
  schema: z.object({
    id: z.string(),
    code: z.string(),
    category: z.enum([
      'Studio Focus',
      'Q2 Availability Ledger',
      'Reading & Research',
      'Bench & Tooling',
    ]),
    title: z.string(),
    status: z.string(),
    detail: z.string(),
    meta: z.string(),
    order: z.number(),
  }),
});

const faq = defineCollection({
  loader: file('./src/content/faq.json'),
  schema: z.object({
    id: z.string(),
    question: z.string(),
    answer: z.string(),
    on: z.array(z.enum(['home', 'advisory'])),
  }),
});

export const collections = { work, notes, legal, cv, now, faq };
