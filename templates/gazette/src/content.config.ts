import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const marketDeltaSchema = z.object({
  ticker: z.string(),
  label: z.string(),
  value: z.string(),
  change: z.string(),
  direction: z.enum(['up', 'down', 'flat']),
});

const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: z.object({
    dispatchCode: z.string(),
    title: z.string(),
    deck: z.string(),
    summary: z.string(),
    desk: z.enum(['maritime', 'energy', 'silicon', 'policy']),
    deskLabel: z.string(),
    dateline: z.string(),
    filedAt: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string(),
    authorRole: z.string(),
    readMinutes: z.number().int().positive(),
    featured: z.boolean().default(false),
    leadStory: z.boolean().default(false),
    wireBullets: z.tuple([z.string(), z.string(), z.string()]),
    marketDelta: marketDeltaSchema,
    keyMetric: z.object({
      label: z.string(),
      value: z.string(),
      context: z.string(),
    }),
    chartPlate: z.enum(['freight-curve', 'wafer-ledger', 'hvdc-load', 'strait-density']),
    chartCaption: z.string(),
    sources: z.array(z.string()).min(1),
    draft: z.boolean().default(false),
  }),
});

const editions = defineCollection({
  loader: file('src/content/editions.json'),
  schema: z.object({
    id: z.string(),
    issueNumber: z.number().int().positive(),
    date: z.string(),
    filedUtc: z.string(),
    headline: z.string(),
    editorNote: z.string(),
    leadDesk: z.enum(['maritime', 'energy', 'silicon', 'policy']),
    readMinutes: z.number().int().positive(),
    dispatchCount: z.number().int().positive(),
    topIndicators: z.array(
      z.object({
        ticker: z.string(),
        value: z.string(),
        change: z.string(),
        direction: z.enum(['up', 'down', 'flat']),
      }),
    ),
    highlights: z.array(
      z.object({
        desk: z.enum(['maritime', 'energy', 'silicon', 'policy']),
        deskLabel: z.string(),
        title: z.string(),
        summary: z.string(),
        storySlug: z.string(),
      }),
    ),
    sponsorLine: z.string(),
  }),
});

const tiers = defineCollection({
  loader: file('src/content/tiers.json'),
  schema: z.object({
    id: z.enum(['free-wire', 'pro-desk', 'team-10']),
    code: z.string(),
    name: z.string(),
    seatsLabel: z.string(),
    monthlyPrice: z.number().nonnegative(),
    annualMonthlyPrice: z.number().nonnegative(),
    annualTotal: z.number().nonnegative(),
    unitNote: z.string(),
    blurb: z.string(),
    features: z.array(z.string()).min(3),
    ctaLabel: z.string(),
    featured: z.boolean().default(false),
    order: z.number().int(),
  }),
});

const faq = defineCollection({
  loader: file('src/content/faq.json'),
  schema: z.object({
    id: z.string(),
    question: z.string(),
    answer: z.string(),
    on: z.array(z.enum(['home', 'subscribe', 'advertise'])),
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

export const collections = {
  stories,
  editions,
  tiers,
  faq,
  legal,
};
