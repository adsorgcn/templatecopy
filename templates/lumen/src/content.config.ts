/**
 * Content collections. Each block below describes one folder in src/content
 * and the fields every file in it must have. To add a blog post, a changelog
 * entry, an integration, a customer story or a help article, copy an existing
 * file in that folder, rename it (the file name becomes the URL) and edit it.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

/** A text field: plain quotes typed in the file are shown as typographic quotes. */
const text = () => z.string().transform(typo);

/** Illustration styles drawn by src/components/LightStudy.astro. */
export const studies = ['aperture', 'slit', 'sweep', 'horizon', 'lattice', 'lens'] as const;

/** Icons drawn by src/components/Glyph.astro. */
export const glyphs = [
  'book', 'ticket', 'bubble', 'branch', 'envelope', 'grid', 'clock', 'buoy', 'folder', 'hook', 'key', 'pen',
] as const;

/** A JSON list file; each item remembers its position so pages keep the file's order. */
const list = (path: string) =>
  file(path, { parser: (text) => (JSON.parse(text) as Record<string, unknown>[]).map((item, i) => ({ ...item, position: i })) });

const md = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.md' });
const json = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.json' });

/** Blog articles → /blog/<file-name>/ */
const blog = defineCollection({
  loader: md('blog'),
  schema: z.object({
    title: text(),
    description: z.string().min(50).max(200).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('team'),
    tags: z.array(text()).default([]),
    cover: z.enum(studies).default('aperture'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** Release notes → /changelog/<file-name>/ */
const releaseNotes = defineCollection({
  loader: md('changelog'),
  schema: z.object({
    title: text(),
    version: text(),
    date: z.coerce.date(),
    summary: text(),
    kinds: z.array(z.enum(['new', 'improved', 'fixed', 'security'])).min(1),
  }),
});

/** Connectors → /integrations/<file-name>/ */
const connectors = defineCollection({
  loader: md('integrations'),
  schema: z.object({
    name: text(),
    summary: text(),
    category: text(),
    glyph: z.enum(glyphs),
    status: z.enum(['Available', 'Beta']).default('Available'),
    reads: z.array(text()).min(1),
    permissions: z.array(text()).min(1),
    sync: text(),
    setupMinutes: z.number().int().positive(),
    builtBy: text(),
    docsUrl: z.url().optional(),
    order: z.number().default(100),
  }),
});

/** Customer stories → /customers/<file-name>/ */
const stories = defineCollection({
  loader: md('customers'),
  schema: z.object({
    company: text(),
    headline: text(),
    summary: text(),
    industry: text(),
    size: text(),
    region: text(),
    wordmark: z.enum(['serif', 'mono', 'heavy', 'spaced']).default('serif'),
    cover: z.enum(studies).default('horizon'),
    quote: z.object({ text: text(), name: text(), role: text() }),
    stats: z.array(z.object({ value: text(), label: text() })).min(2).max(4),
    uses: z.array(reference('integrations')).default([]),
    date: z.coerce.date(),
  }),
});

/** Help center articles → /help/<file-name>/ */
const help = defineCollection({
  loader: md('help'),
  schema: z.object({
    title: text(),
    description: text(),
    category: z.enum(['Getting started', 'Connecting sources', 'Answers & citations', 'Admin & security', 'Billing']),
    order: z.number().default(100),
    updated: z.coerce.date(),
  }),
});

/** Privacy, terms, refund → /privacy/ /terms/ /refund/ */
const legal = defineCollection({
  loader: md('legal'),
  schema: z.object({
    title: text(),
    description: text(),
    updated: z.coerce.date(),
  }),
});

/** People: blog authors and the team on /about/. File name = id used in posts. */
const team = defineCollection({
  loader: json('team'),
  schema: z.object({
    name: text(),
    role: text(),
    bio: text(),
    order: z.number().default(100),
  }),
});

/** Pricing plans. `id` must match a key in site.payments.links. */
const plans = defineCollection({
  loader: json('plans'),
  schema: z.object({
    id: z.string(),
    name: text(),
    blurb: text(),
    monthly: z.number().nullable(),
    annual: z.number().nullable(),
    unit: text(),
    note: text().optional(),
    features: z.array(text()),
    cta: text(),
    featured: z.boolean().default(false),
    contactSales: z.boolean().default(false),
    order: z.number(),
  }),
});

/** Rows of the comparison table on /pricing/. Values: true, false or short text, keyed by plan id. */
const compare = defineCollection({
  loader: list('src/content/compare.json'),
  schema: z.object({
    position: z.number(),
    group: text(),
    feature: text(),
    values: z.record(z.string(), z.union([z.boolean(), text()])),
  }),
});

/** Frequently asked questions. `on` decides where each one appears. */
const faq = defineCollection({
  loader: list('src/content/faq.json'),
  schema: z.object({
    position: z.number(),
    question: text(),
    answer: text(),
    on: z.array(z.enum(['home', 'pricing'])),
  }),
});

/** Company names shown in the "trusted by" strip. */
const logos = defineCollection({
  loader: list('src/content/logos.json'),
  schema: z.object({
    position: z.number(),
    name: text(),
    style: z.enum(['serif', 'mono', 'heavy', 'spaced']),
  }),
});

/** Feature cards on the home page. */
const features = defineCollection({
  loader: list('src/content/features.json'),
  schema: z.object({
    position: z.number(),
    title: text(),
    body: text(),
    glyph: z.enum(glyphs),
    size: z.enum(['wide', 'normal']).default('normal'),
    /** Optional lines shown in a small readout panel at the bottom of the card */
    specimen: z.array(text()).optional(),
  }),
});

/**
 * The playable demo in the hero. Each file is one sample question.
 * In `answer`, write [1], [2], [3] where a sentence relies on a source;
 * the number is the position of that source in `sources`.
 */
const demo = defineCollection({
  loader: json('demo'),
  schema: z.object({
    order: z.number(),
    question: text(),
    keywords: z.array(text()),
    answer: text(),
    sources: z
      .array(
        z.object({
          title: text(),
          where: text(),
          updated: text(),
          lines: z.array(text()).min(2),
          cited: z.number().int().min(0),
        }),
      )
      .min(1)
      .max(4),
  }),
});

export const collections = { blog, changelog: releaseNotes, integrations: connectors, customers: stories, help, legal, team, plans, compare, faq, logos, features, demo };
