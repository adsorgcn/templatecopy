/**
 * Content collections for the `ledger` template.
 * Every folder or JSON file in `src/content/` is validated at build time.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

/** Copperplate geometric financial diagrams drawn by src/components/Engraving.astro. */
export const engravings = [
  'journal-split',
  'escrow-vault',
  'fx-bridge',
  'webhook-seal',
  'audit-tree',
  'settlement-ring',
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

/** Blog articles → /blog/<slug>/ */
const blog = defineCollection({
  loader: md('blog'),
  schema: z.object({
    title: text(),
    description: z.string().min(50).max(200).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('team'),
    tags: z.array(text()).default([]),
    cover: z.enum(engravings).default('journal-split'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** Release notes → /changelog/<slug>/ */
const changelog = defineCollection({
  loader: md('changelog'),
  schema: z.object({
    title: text(),
    version: z.coerce.string().transform(typo),
    date: z.coerce.date(),
    summary: text(),
    kinds: z.array(z.enum(['new', 'improved', 'fixed', 'security'])).min(1),
  }),
});

/** Customer audit stories → /customers/<slug>/ */
const customers = defineCollection({
  loader: md('customers'),
  schema: z.object({
    company: text(),
    headline: text(),
    summary: text(),
    industry: text(),
    size: text(),
    region: text(),
    wordmark: z.enum(['serif', 'mono', 'heavy', 'spaced']).default('serif'),
    cover: z.enum(engravings).default('audit-tree'),
    quote: z.object({ text: text(), name: text(), role: text() }),
    stats: z
      .array(z.object({ value: z.coerce.string().transform(typo), label: text() }))
      .min(2)
      .max(4),
    date: z.coerce.date(),
  }),
});

/** Static API & Webhook reference entries → /reference/#<id> */
const endpoints = defineCollection({
  loader: json('endpoints'),
  schema: z.object({
    order: z.number(),
    method: z.enum(['POST', 'GET', 'WEBHOOK']),
    path: z.string(),
    title: text(),
    summary: text(),
    status: z.string(),
    idempotent: z.boolean().default(true),
    fields: z
      .array(
        z.object({
          name: z.string(),
          type: z.string(),
          note: text(),
        }),
      )
      .min(2),
    requestJson: z.string(),
    responseJson: z.string(),
    ledgerEffect: text(),
  }),
});

/** Legal policies → /privacy/, /terms/, /refund/ */
const legal = defineCollection({
  loader: md('legal'),
  schema: z.object({
    title: text(),
    description: text(),
    updated: z.coerce.date(),
  }),
});

/** Team members on /about/ and blog authors */
const team = defineCollection({
  loader: json('team'),
  schema: z.object({
    name: text(),
    role: text(),
    bio: text(),
    order: z.number().default(100),
  }),
});

/** Pricing plans; `id` matches keys in `site.payments.links` */
const plans = defineCollection({
  loader: json('plans'),
  schema: z.object({
    id: z.string(),
    name: text(),
    blurb: text(),
    monthly: z.number().nullable(),
    annual: z.number().nullable(),
    unit: text(),
    rateNote: text(),
    note: text().optional(),
    features: z.array(text()),
    cta: text(),
    featured: z.boolean().default(false),
    contactSales: z.boolean().default(false),
    order: z.number(),
  }),
});

/** Plan feature comparison rows on /pricing/ */
const compare = defineCollection({
  loader: list('src/content/compare.json'),
  schema: z.object({
    position: z.number(),
    group: text(),
    feature: text(),
    values: z.record(z.string(), z.union([z.boolean(), text()])),
  }),
});

/** Frequently asked questions on / and /pricing/ */
const faq = defineCollection({
  loader: list('src/content/faq.json'),
  schema: z.object({
    position: z.number(),
    question: text(),
    answer: text(),
    on: z.array(z.enum(['home', 'pricing'])),
  }),
});

/** Fictional company wordmarks in the trust bar */
const logos = defineCollection({
  loader: list('src/content/logos.json'),
  schema: z.object({
    position: z.number(),
    name: text(),
    style: z.enum(['serif', 'mono', 'heavy', 'spaced']),
  }),
});

/** Editorial feature cards on the home page */
const features = defineCollection({
  loader: list('src/content/features.json'),
  schema: z.object({
    position: z.number(),
    title: text(),
    body: text(),
    engraving: z.enum(engravings),
    size: z.enum(['wide', 'normal']).default('normal'),
    specimen: z
      .array(
        z.object({
          side: z.enum(['DR', 'CR', 'EQ']),
          account: z.string(),
          amount: z.string(),
        }),
      )
      .min(2),
  }),
});

/** Playable hero Double-Entry API Sandbox scenarios */
const sandbox = defineCollection({
  loader: json('sandbox'),
  schema: z.object({
    order: z.number(),
    chipLabel: z.string(),
    eventType: z.string(),
    description: text(),
    currency: z.string(),
    symbol: z.string(),
    amountCents: z.number().int().positive(),
    taxRateBps: z.number().int().nonnegative(),
    taxJurisdiction: z.string(),
    isReversal: z.boolean().default(false),
    idempotencyPrefix: z.string(),
    accounts: z.object({
      receivable: z.string(),
      receivableName: z.string(),
      fee: z.string(),
      feeName: z.string(),
      tax: z.string(),
      taxName: z.string(),
      payout: z.string(),
      payoutName: z.string(),
    }),
  }),
});

export const collections = {
  blog,
  changelog,
  customers,
  endpoints,
  legal,
  team,
  plans,
  compare,
  faq,
  logos,
  features,
  sandbox,
};
