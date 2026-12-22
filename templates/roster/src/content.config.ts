/**
 * Content collections for Dayshift (roster template).
 *
 * - jobs:      src/content/jobs/*.md       -> /jobs/<slug>/
 * - companies: src/content/companies/*.md  -> /companies/<slug>/
 * - salaries:  src/content/salaries.json   -> /salaries/
 * - blog:      src/content/blog/*.md       -> /blog/<slug>/
 * - legal:     src/content/legal/*.md      -> /privacy/, /terms/, /refund/
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

export const disciplines = ['engineering', 'design', 'product', 'data'] as const;
export const companyMarks = ['northbeam', 'kestrel', 'tideway', 'loomwork', 'cinder', 'sable'] as const;
export const coverPatterns = ['horizon', 'departure', 'overlap', 'band'] as const;

const md = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.md' });

/** Hiring companies -> /companies/<slug>/ */
const companies = defineCollection({
  loader: md('companies'),
  schema: z.object({
    name: text(),
    tagline: text(),
    summary: text(),
    mark: z.enum(companyMarks),
    sector: text(),
    size: text(),
    founded: z.number().int(),
    hq: text(),
    remotePolicy: text(),
    utcMin: z.number().int().min(-12).max(14),
    utcMax: z.number().int().min(-12).max(14),
    coreHoursUtc: text(),
    website: z.url(),
    stack: z.array(text()).min(2),
    perks: z.array(text()).min(3),
    order: z.number().default(100),
  }),
});

/** Verified job listings -> /jobs/<slug>/ */
const jobs = defineCollection({
  loader: md('jobs'),
  schema: z.object({
    code: z.string(),
    title: text(),
    summary: z.string().min(40).max(220).transform(typo),
    company: reference('companies'),
    discipline: z.enum(disciplines),
    level: z.enum(['Mid-level', 'Senior', 'Staff', 'Principal', 'Lead']),
    workMode: z.enum(['Remote', 'Hybrid']).default('Remote'),
    locationNote: text(),
    salaryMin: z.number().int().positive(),
    salaryMax: z.number().int().positive(),
    equity: text(),
    utcMin: z.number().int().min(-12).max(14),
    utcMax: z.number().int().min(-12).max(14),
    teamCoreStartUtc: z.number().int().min(0).max(23),
    teamCoreEndUtc: z.number().int().min(0).max(23),
    minOverlapHours: z.number().int().min(1).max(8).default(4),
    pinned: z.boolean().default(false),
    posted: z.coerce.date(),
    validThrough: z.coerce.date(),
    applyUrl: z.string().default(''),
    stack: z.array(text()).min(2),
    rituals: z.array(text()).min(2),
    benefits: z.array(text()).min(3),
    process: z
      .array(
        z.object({
          step: text(),
          duration: text(),
          detail: text(),
        }),
      )
      .min(3),
  }),
});

/** Compensation benchmark rows -> /salaries/ */
const salaries = defineCollection({
  loader: file('src/content/salaries.json', {
    parser: (raw) =>
      (JSON.parse(raw) as Record<string, unknown>[]).map((row, idx) => ({
        id: `${row.discipline}-${row.levelSlug ?? idx}`,
        position: idx,
        ...row,
      })),
  }),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    discipline: z.enum(disciplines),
    level: text(),
    levelSlug: z.string(),
    yearsTypical: text(),
    p25: z.number().int().positive(),
    p50: z.number().int().positive(),
    p75: z.number().int().positive(),
    p90: z.number().int().positive(),
    sampleSize: z.number().int().positive(),
    overlapTypical: text(),
    note: text(),
  }),
});

/** Editorial dispatches -> /blog/<slug>/ */
const blog = defineCollection({
  loader: md('blog'),
  schema: z.object({
    title: text(),
    description: z.string().min(50).max(200).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    authorName: text(),
    authorRole: text(),
    tags: z.array(text()).default([]),
    cover: z.enum(coverPatterns).default('horizon'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** Legal policies -> /privacy/, /terms/, /refund/ */
const legal = defineCollection({
  loader: md('legal'),
  schema: z.object({
    title: text(),
    description: z.string().min(30).transform(typo),
    updated: z.coerce.date(),
  }),
});

export const collections = { companies, jobs, salaries, blog, legal };
