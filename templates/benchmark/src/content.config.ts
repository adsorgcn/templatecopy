/**
 * Content collections schema (`src/content/`).
 * To add a benchmarked contender, a lab report, a commercial plan, a team member,
 * or a policy page, create a file in the matching directory following these schemas.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

export const categories = [
  'Edge & Key-Value Store',
  'Relational & Analytical SQL',
  'Inference & Model Runtime',
  'Vector & Event Engine',
] as const;

export const licenses = [
  'MIT',
  'Apache-2.0',
  'Source-Available',
  'Proprietary Cloud',
] as const;

export const reportFigures = [
  'burst-cliff',
  'quorum-tail',
  'cost-multiplier',
  'nvme-queue',
] as const;

const md = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.md' });
const json = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.json' });
const list = (path: string) =>
  file(path, {
    parser: (raw) =>
      (JSON.parse(raw) as Record<string, unknown>[]).map((item, i) => ({
        id: String(item.id ?? `item-${i + 1}`),
        ...item,
        position: i,
      })),
  });

/** Benchmarked platforms → /reviews/<slug>/ and the interactive leaderboards */
const contenders = defineCollection({
  loader: md('contenders'),
  schema: z.object({
    name: text(),
    tagline: text(),
    summary: text(),
    category: z.enum(categories),
    license: z.enum(licenses),
    awardBadge: text().optional(),
    versionTested: text(),
    runHash: z.string(),
    testedAt: z.coerce.date(),

    // 4 normalized sub-scores (0–100) driving the live weight sliders
    speedScore: z.number().min(0).max(100),
    costScore: z.number().min(0).max(100),
    reliabilityScore: z.number().min(0).max(100),
    opennessScore: z.number().min(0).max(100),

    // 14 measured dimensions across latency, cost, durability, and portability
    p50Ms: z.number().positive(),
    p50CiMs: z.number().nonnegative(),
    p99Ms: z.number().positive(),
    p99CiMs: z.number().nonnegative(),
    coldStartMs: z.number().positive(),
    throughputOps: z.number().int().positive(),
    costPerMillion: z.number().nonnegative(),
    idleFloorMonthly: z.number().nonnegative(),
    egressPerGb: z.number().nonnegative(),
    uptimePct: z.number().min(90).max(100),
    durabilityRpo: text(),
    replicationRegions: text(),
    selfHostable: text(),
    wireProtocol: text(),
    exportFormat: text(),

    // Outbound vendor & optional affiliate referral URL
    vendorUrl: z.url(),
    affiliateUrl: z.url().optional(),

    // Editorial pros, trade-offs, and workload fit
    bestFor: text(),
    avoidIf: text(),
    pros: z.array(text()).min(3).max(5),
    tradeoffs: z.array(text()).min(2).max(4),

    // Workload latency curve (concurrency -> p50 & p99 in ms)
    workloadCurve: z
      .array(
        z.object({
          concurrency: z.number().int().positive(),
          p50: z.number().positive(),
          p99: z.number().positive(),
        }),
      )
      .length(4),

    // Pricing calculator parameters for /reviews/[slug]/
    pricingModel: z.object({
      baseMonthly: z.number().nonnegative(),
      perMillionOps: z.number().nonnegative(),
      perGbStorage: z.number().nonnegative(),
      perGbEgress: z.number().nonnegative(),
      freeOpsMillions: z.number().nonnegative(),
    }),
  }),
});

/** Deep-dive benchmark dispatches → /reports/<slug>/ */
const reports = defineCollection({
  loader: md('reports'),
  schema: z.object({
    title: text(),
    description: z.string().min(40).max(200).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('team'),
    figure: z.enum(reportFigures),
    keyFinding: text(),
    contendersTested: z.array(reference('contenders')).min(2),
    tags: z.array(text()).default([]),
    draft: z.boolean().default(false),
  }),
});

/** Dataset Pro & sponsorship offerings on /advertise/. `id` matches site.payments.links keys. */
const plans = defineCollection({
  loader: json('plans'),
  schema: z.object({
    id: z.string(),
    kind: z.enum(['dataset', 'audit', 'sponsorship']),
    name: text(),
    blurb: text(),
    monthly: z.number().nonnegative(),
    annual: z.number().nonnegative(),
    unit: text(),
    deliverables: z.array(text()).min(3),
    cta: text(),
    featured: z.boolean().default(false),
    firewallNote: text(),
    order: z.number(),
  }),
});

/** Lab engineers & report authors → /about/ and report bylines */
const team = defineCollection({
  loader: json('team'),
  schema: z.object({
    name: text(),
    role: text(),
    specialty: text(),
    bio: text(),
    order: z.number().default(100),
  }),
});

/** Legal & disclosure documents → /privacy/, /terms/, /refund/ */
const legal = defineCollection({
  loader: md('legal'),
  schema: z.object({
    title: text(),
    description: text(),
    updated: z.coerce.date(),
  }),
});

/** Methodology & commercial FAQ → /methodology/ and /advertise/ */
const faq = defineCollection({
  loader: list('src/content/faq.json'),
  schema: z.object({
    position: z.number(),
    question: text(),
    answer: text(),
    on: z.array(z.enum(['methodology', 'advertise'])),
  }),
});

export const collections = {
  contenders,
  reports,
  plans,
  team,
  legal,
  faq,
};
