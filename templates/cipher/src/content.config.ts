/**
 * Content collections schema for cipher.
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

/** Interactive browser Web-Crypto verifier workloads → src/content/workloads.json */
const workloads = defineCollection({
  loader: list('src/content/workloads.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    name: z.string(),
    shortLabel: z.string(),
    domainTag: z.string(),
    circuitSlug: z.string(),
    defaultBatch: z.number().int().min(64).max(4096),
    proofSizeKb: z.number().positive(),
    constraintsPerOp: z.number().int().positive(),
    directL1CostUsd: z.number().positive(),
    fixedSettlementUsd: z.number().positive(),
    proverPerOpUsd: z.number().positive(),
    baseProveMs: z.number().positive(),
    perOpProveMs: z.number().positive(),
    verifyMs: z.number().positive(),
    defaultPayload: z.string(),
    leaves: z.array(z.string()).length(3),
    summary: text(),
  }),
});

/** Standard zero-knowledge circuits → /circuits/<slug>/ */
const circuits = defineCollection({
  loader: md('circuits'),
  schema: z.object({
    name: z.string(),
    code: z.string(),
    category: z.enum(['Rollup', 'Privacy', 'Consensus', 'Compute']),
    arithmetization: z.string(),
    constraints: z.number().int().positive(),
    proofSizeKb: z.number().positive(),
    proveTimeSec: z.number().positive(),
    verifyTimeMs: z.number().positive(),
    peakRamGb: z.number().positive(),
    auditStatus: z.enum(['Formally Verified', 'Audited']),
    auditId: z.string(),
    summary: z.string().min(40).max(210).transform(typo),
    publicInputs: z.array(z.string()).min(2),
    privateWitness: z.array(z.string()).min(2),
    sdkSnippet: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

/** Independent cryptographic security audit dossiers → /audits/ */
const audits = defineCollection({
  loader: md('audits'),
  schema: z.object({
    title: text(),
    firm: z.string(),
    date: z.coerce.date(),
    commitHash: z.string(),
    protocolVersion: z.string(),
    scope: z.array(z.string()).min(2),
    summary: z.string().min(40).max(220).transform(typo),
    counts: z.object({
      critical: z.number().int().nonnegative(),
      high: z.number().int().nonnegative(),
      medium: z.number().int().nonnegative(),
      low: z.number().int().nonnegative(),
      informational: z.number().int().nonnegative(),
    }),
    findings: z.array(
      z.object({
        code: z.string(),
        severity: z.enum(['Critical', 'High', 'Medium', 'Low', 'Informational']),
        title: text(),
        module: z.string(),
        status: z.enum(['Resolved', 'Formally Proved', 'Acknowledged']),
        fixCommit: z.string(),
      }),
    ),
    order: z.number().default(100),
  }),
});

/** Prover & Sequencer infrastructure plans → /pricing/ */
const plans = defineCollection({
  loader: json('plans'),
  schema: z.object({
    id: z.string(),
    name: text(),
    badge: z.string(),
    blurb: text(),
    priceMonthly: z.number().nullable(),
    priceAnnual: z.number().nullable(),
    unit: text(),
    note: text().optional(),
    features: z.array(text()).min(4),
    cta: text(),
    featured: z.boolean().default(false),
    contactSales: z.boolean().default(false),
    order: z.number(),
  }),
});

/** Feature comparison matrix rows on /pricing/ */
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

/** Protocol, verifier & prover FAQs */
const faq = defineCollection({
  loader: list('src/content/faq.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    question: text(),
    answer: text(),
    on: z.array(z.enum(['home', 'pricing', 'verifier'])),
  }),
});

/** Core researchers & protocol contributors */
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

/** Cryptography & distributed systems notes → /research/<slug>/ */
const research = defineCollection({
  loader: md('research'),
  schema: z.object({
    title: text(),
    subtitle: text(),
    description: z.string().min(50).max(210).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('team'),
    paperId: z.string(),
    tags: z.array(z.string()).default([]),
    plate: z.enum(['sphere', 'merkle', 'hypercube', 'horizon']).default('sphere'),
    readout: z.string(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** Legal & non-financial notices → /privacy/, /terms/, /refund/ */
const legal = defineCollection({
  loader: md('legal'),
  schema: z.object({
    title: text(),
    subtitle: text(),
    description: z.string().min(40).max(210).transform(typo),
    updated: z.coerce.date(),
  }),
});

export const collections = {
  workloads,
  circuits,
  audits,
  plans,
  compare,
  faq,
  team,
  research,
  legal,
};
