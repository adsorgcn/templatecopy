/**
 * Content collections: what fields every tool, category, list, article,
 * editor and legal page must have. Add an entry = add one .md file to the
 * matching folder in src/content/. The build stops with a clear message
 * if a required field is missing or misspelled.
 */
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { GLYPH_MARKS, PLATFORMS, PRICE_BANDS } from './lib/taxonomy';

const markdownIn = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.md' });

const categoriesSchema = defineCollection({
  loader: markdownIn('categories'),
  schema: z.object({
    name: z.string(),
    /** One or two words printed around the rim of the scope. Defaults to the first word of the name. */
    label: z.string().max(10).optional(),
    /** One line, shown on cards. */
    short: z.string(),
    /** Meta description for the category page. */
    description: z.string().min(50),
    /** 0–7. Decides the sector on the scope: 0 = north (000°), then clockwise every 45°. */
    order: z.number().int().min(0).max(7),
  }),
});

const editorsSchema = defineCollection({
  loader: markdownIn('editors'),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    /** Beat the editor covers, shown on cards. */
    beat: z.string(),
    /** Joined the desk (year). */
    since: z.number().int(),
  }),
});

const toolsSchema = defineCollection({
  loader: markdownIn('tools'),
  schema: z.object({
    name: z.string(),
    tagline: z.string().max(90),
    /** Meta description and card text. */
    summary: z.string().min(60).max(220),
    category: reference('categories'),
    pricing: z.enum(PRICE_BANDS),
    /** Short price line, e.g. "From $12 / month". */
    priceLine: z.string(),
    plans: z
      .array(z.object({ name: z.string(), price: z.string(), detail: z.string() }))
      .min(1),
    tags: z.array(z.string()).min(2).max(6),
    platforms: z.array(z.enum(PLATFORMS)).min(1),
    features: z.array(z.string()).min(3),
    strengths: z.array(z.string()).min(2),
    weaknesses: z.array(z.string()).min(1),
    /** Who should use it, in one sentence. */
    bestFor: z.string(),
    /** Editor scores, 1–10 each. The signal score is calculated from these. */
    scores: z.object({
      quality: z.number().min(1).max(10),
      ease: z.number().min(1).max(10),
      value: z.number().min(1).max(10),
      privacy: z.number().min(1).max(10),
    }),
    mark: z.enum(GLYPH_MARKS),
    /** Tile colour of the drawn logo. */
    tone: z.enum(['ink', 'signal', 'paper']).default('ink'),
    website: z.url(),
    /** Optional affiliate / referral link. When set, the Visit button uses it and is marked sponsored. */
    affiliate: z.url().optional(),
    alternatives: z.array(reference('tools')).default([]),
    reviewer: reference('editors'),
    /** Paid placement: pinned to the top and labelled. */
    sponsored: z.boolean().default(false),
    /** Editor's pick on the home page. */
    featured: z.boolean().default(false),
    added: z.coerce.date(),
    /** Last day of the editor's test. */
    tested: z.coerce.date(),
  }),
});

const listsSchema = defineCollection({
  loader: markdownIn('lists'),
  schema: z.object({
    title: z.string(),
    /** Short version for cards, e.g. "Coding assistants for solo developers". */
    short: z.string(),
    description: z.string().min(60),
    audience: z.string(),
    updated: z.coerce.date(),
    editor: reference('editors'),
    criteria: z.array(z.string()).min(2),
    picks: z
      .array(
        z.object({
          tool: reference('tools'),
          award: z.string(),
          why: z.string(),
        }),
      )
      .min(3),
  }),
});

const postsSchema = defineCollection({
  loader: markdownIn('posts'),
  schema: z.object({
    title: z.string(),
    description: z.string().min(60),
    kicker: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('editors'),
    tools: z.array(reference('tools')).default([]),
  }),
});

const legalSchema = defineCollection({
  loader: markdownIn('legal'),
  schema: z.object({
    title: z.string(),
    description: z.string().min(40),
    updated: z.coerce.date(),
  }),
});

export const collections = {
  categories: categoriesSchema,
  editors: editorsSchema,
  tools: toolsSchema,
  lists: listsSchema,
  posts: postsSchema,
  legal: legalSchema,
};
