import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tokens = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/tokens' }),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    cssVar: z.string(),
    tailwindKey: z.string(),
    hex: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
    rgb: z.string(),
    hsl: z.string(),
    coatCode: z.string(),
    finish: z.string(),
    role: z.string(),
    group: z.enum(['Foundation', 'Typography & Ink', 'Signal & Wayfinding']),
    recommendedInk: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
    prohibitedOn: z.array(z.string()).default([]),
    order: z.number().int(),
  }),
});

const kits = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/kits' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    category: z.string(),
    formats: z.array(z.string()),
    sizeLabel: z.string(),
    checksum: z.string(),
    summary: z.string(),
    contents: z.array(z.string()),
    downloadHref: z.string(),
    downloadFilename: z.string(),
    usageRight: z.string(),
    order: z.number().int(),
  }),
});

const licenses = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/licenses' }),
  schema: z.object({
    id: z.string(),
    code: z.string(),
    name: z.string(),
    price: z.number(),
    unit: z.string(),
    summary: z.string(),
    audience: z.string(),
    deliverables: z.array(z.string()),
    slaNote: z.string(),
    cta: z.string(),
    featured: z.boolean().default(false),
    order: z.number().int(),
  }),
});

const voice = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/voice' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    channel: z.string(),
    principle: z.string(),
    rationale: z.string(),
    approvedExample: z.string(),
    prohibitedExample: z.string(),
    annotation: z.string(),
    order: z.number().int(),
  }),
});

const changelog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/changelog' }),
  schema: z.object({
    version: z.string(),
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(['Tokens & Wayfinding', 'Typography', 'Identity & Logo', 'Accessibility']),
    breaking: z.boolean().default(false),
    affectedChapters: z.array(z.string()),
    authorRole: z.string(),
    draft: z.boolean().default(false),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/legal' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    description: z.string(),
    updated: z.string(),
  }),
});

export const collections = {
  tokens,
  kits,
  licenses,
  voice,
  changelog,
  legal,
};
