/**
 * Content collections schema for the `pocket` template.
 * Every folder or JSON list under src/content/ is validated here at build time.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

export const screenIds = ['today', 'dial', 'ledger', 'plaintext'] as const;
export const formFactorIds = ['handset', 'slate', 'desktop'] as const;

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

/** Data-driven app screens for the playable hero bezel & feature deep-dives. */
const screens = defineCollection({
  loader: list('src/content/screens.json'),
  schema: z.object({
    id: z.enum(screenIds),
    position: z.number(),
    tabLabel: text(),
    eyebrow: text(),
    title: text(),
    summary: text(),
    shortcut: text(),
    statusLine: text(),
    specs: z.array(z.object({ label: text(), value: text() })).min(2).max(4),
    tasks: z
      .array(
        z.object({
          id: z.string(),
          text: text(),
          tag: text(),
          estimate: text(),
          done: z.boolean(),
          primary: z.boolean().default(false),
        }),
      )
      .optional(),
    dial: z
      .object({
        presets: z.array(z.number().int().positive()),
        defaultMinutes: z.number().int().positive(),
        activeLabel: text(),
        cadenceNote: text(),
      })
      .optional(),
    ledger: z
      .object({
        streakDays: z.number().int().nonnegative(),
        monthMinutes: z.number().int().nonnegative(),
        days: z.array(
          z.object({
            date: z.string(),
            minutes: z.number().int().nonnegative(),
            task: text(),
            cleared: z.boolean(),
          }),
        ),
      })
      .optional(),
    plaintext: z
      .object({
        path: z.string(),
        encoding: z.string(),
        syncState: text(),
      })
      .optional(),
  }),
});

/** Platform installers & archives listed on /download/. */
const builds = defineCollection({
  loader: list('src/content/builds.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    title: text(),
    formFactor: z.enum(formFactorIds),
    channel: text(),
    version: z.string(),
    date: z.string(),
    size: z.string(),
    arch: text(),
    sha256: z.string().regex(/^[a-f0-9]{64}$/i, 'SHA-256 checksum must be 64 hex characters'),
    requirements: text(),
    useDirect: z.boolean().default(false),
    notes: z.array(text()).min(2).max(4),
  }),
});

/** Pricing & license tiers on /pricing/ and the home preview. */
const plans = defineCollection({
  loader: json('plans'),
  schema: z.object({
    id: z.string(),
    name: text(),
    badge: text(),
    blurb: text(),
    price: z.number().nonnegative(),
    cadence: text(),
    note: text(),
    features: z.array(text()).min(3),
    cta: text(),
    featured: z.boolean().default(false),
    order: z.number(),
  }),
});

/** Feature comparison rows on /pricing/. */
const compare = defineCollection({
  loader: list('src/content/compare.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    group: text(),
    feature: text(),
    values: z.record(z.string(), z.union([z.boolean(), text()])),
  }),
});

/** Reader and user field notes (fictional demo quotes — no fake star ratings). */
const notes = defineCollection({
  loader: list('src/content/notes.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    quote: text(),
    name: text(),
    role: text(),
    setup: text(),
  }),
});

/** Frequently asked questions shown on /, /pricing/ and /download/. */
const faq = defineCollection({
  loader: list('src/content/faq.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    question: text(),
    answer: text(),
    on: z.array(z.enum(['home', 'pricing', 'download'])),
  }),
});

/** Release notes → /changelog/<slug>/ */
const changelog = defineCollection({
  loader: md('changelog'),
  schema: z.object({
    title: text(),
    version: z.string(),
    codename: text(),
    date: z.coerce.date(),
    summary: z.string().min(40).max(200).transform(typo),
    kinds: z.array(z.enum(['new', 'improved', 'fixed', 'security'])).min(1),
    screen: z.enum(screenIds),
    specimenLabel: text(),
    specimenValue: text(),
  }),
});

/** User manual articles → /help/<slug>/ */
const help = defineCollection({
  loader: md('help'),
  schema: z.object({
    title: text(),
    description: z.string().min(40).max(200).transform(typo),
    category: z.enum(['Getting started', 'Files & sync', 'Controls & shortcuts', 'Licensing']),
    order: z.number().default(100),
    updated: z.coerce.date(),
    readout: text(),
  }),
});

/** Essays & engineering notes → /blog/<slug>/ */
const blog = defineCollection({
  loader: md('blog'),
  schema: z.object({
    title: text(),
    description: z.string().min(50).max(200).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('team'),
    tags: z.array(text()).default([]),
    screen: z.enum(screenIds).default('dial'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** Studio builders on /about/ and blog authors. */
const team = defineCollection({
  loader: json('team'),
  schema: z.object({
    name: text(),
    role: text(),
    handle: z.string(),
    bio: text(),
    focus: text(),
    order: z.number().default(100),
  }),
});

/** Policy documents → /privacy/, /terms/, /refund/ */
const legal = defineCollection({
  loader: md('legal'),
  schema: z.object({
    title: text(),
    description: z.string().min(40).max(200).transform(typo),
    updated: z.coerce.date(),
  }),
});

export const collections = {
  screens,
  builds,
  plans,
  compare,
  notes,
  faq,
  changelog,
  help,
  blog,
  team,
  legal,
};
