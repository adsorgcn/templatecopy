/**
 * Content collections schema for launchpad.
 * Every folder or JSON list under src/content/ is validated at build time.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

const list = (path: string) =>
  file(path, {
    parser: (raw) =>
      (JSON.parse(raw) as Record<string, unknown>[]).map((item, i) => ({
        id: String(item.id ?? `row-${i}`),
        ...item,
        position: i,
      })),
  });

const md = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.md' });
const json = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.json' });

/** Interactive CLI playground & flamegraph scenarios → src/content/commands.json */
const commands = defineCollection({
  loader: list('src/content/commands.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    chip: z.string(),
    command: z.string(),
    aliases: z.array(z.string()),
    summary: text(),
    totalMs: z.number(),
    baselineMs: z.number(),
    baselineLabel: z.string(),
    speedup: z.string(),
    peakRssMb: z.number(),
    threads: z.number(),
    exitCode: z.number().default(0),
    lines: z.array(
      z.object({
        tone: z.enum(['muted', 'ok', 'warn', 'accent', 'plain']).default('plain'),
        text: z.string(),
      }),
    ),
    phases: z
      .array(
        z.object({
          id: z.string(),
          label: z.string(),
          ms: z.number(),
          rss: z.string(),
          threads: z.number(),
          tone: z.enum(['mint', 'flame']).default('mint'),
          detail: text(),
        }),
      )
      .min(2),
  }),
});

/** Official & community WASI plugins → /plugins/<slug>/ */
const plugins = defineCollection({
  loader: md('plugins'),
  schema: z.object({
    name: z.string(),
    packageName: z.string(),
    category: z.enum(['Core', 'Community', 'Pro']),
    version: z.string(),
    sizeKb: z.number().positive(),
    author: text(),
    installCmd: z.string(),
    summary: z.string().min(40).max(200).transform(typo),
    capabilities: z.array(z.string()).min(1),
    configToml: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

/** Binary releases → /releases/<slug>/ */
const releases = defineCollection({
  loader: md('releases'),
  schema: z.object({
    version: z.string(),
    title: text(),
    date: z.coerce.date(),
    summary: z.string().min(40).max(210).transform(typo),
    perfDelta: z.string(),
    breaking: z.boolean().default(false),
    channel: z.enum(['Stable', 'LTS']).default('Stable'),
    binaries: z
      .array(
        z.object({
          platform: z.string(),
          arch: z.string(),
          filename: z.string(),
          size: z.string(),
          url: z.url(),
          sha256: z.string(),
        }),
      )
      .min(3),
  }),
});

/** Commercial & open-source license tiers → /pricing/ */
const plans = defineCollection({
  loader: json('plans'),
  schema: z.object({
    id: z.string(),
    name: text(),
    badge: z.string(),
    blurb: text(),
    priceOnce: z.number().nullable(),
    priceAnnual: z.number().nullable(),
    unit: text(),
    note: text().optional(),
    features: z.array(text()).min(3),
    cta: text(),
    featured: z.boolean().default(false),
    contactSales: z.boolean().default(false),
    order: z.number(),
  }),
});

/** Feature comparison table rows on /pricing/ */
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

/** License & technical FAQs */
const faq = defineCollection({
  loader: list('src/content/faq.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    question: text(),
    answer: text(),
    on: z.array(z.enum(['home', 'pricing'])),
  }),
});

/** CLI flags reference table on /quickstart/ */
const flags = defineCollection({
  loader: list('src/content/flags.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    flag: z.string(),
    short: z.string().optional(),
    arg: z.string().optional(),
    defaultVal: z.string(),
    edition: z.enum(['Core', 'Pro']).default('Core'),
    description: text(),
  }),
});

/** Cold-build benchmark rows on / */
const benchmarks = defineCollection({
  loader: list('src/content/benchmarks.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    tool: z.string(),
    role: z.string(),
    coldMs: z.number(),
    rssMb: z.number(),
    deps: z.number(),
    highlight: z.boolean().default(false),
  }),
});

/** Fictional engineering sponsors on / */
const sponsors = defineCollection({
  loader: list('src/content/sponsors.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    name: z.string(),
    tier: z.enum(['Foundry', 'Supporter']),
    tagline: text(),
    href: z.url(),
  }),
});

/** Maintainers & essay authors */
const team = defineCollection({
  loader: json('team'),
  schema: z.object({
    name: text(),
    handle: z.string(),
    role: text(),
    bio: text(),
    focus: z.string(),
    order: z.number().default(100),
  }),
});

/** Deep engineering notes → /blog/<slug>/ */
const blog = defineCollection({
  loader: md('blog'),
  schema: z.object({
    title: text(),
    description: z.string().min(50).max(200).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('team'),
    tags: z.array(z.string()).default([]),
    diagram: z.enum(['mmap', 'binary', 'merkle', 'ed25519']).default('mmap'),
    readout: z.string(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** Legal & EULA policies → /privacy/, /terms/, /refund/ */
const legal = defineCollection({
  loader: md('legal'),
  schema: z.object({
    title: text(),
    description: z.string().min(40).max(200).transform(typo),
    updated: z.coerce.date(),
  }),
});

export const collections = {
  commands,
  plugins,
  releases,
  plans,
  compare,
  faq,
  flags,
  benchmarks,
  sponsors,
  team,
  blog,
  legal,
};
