/**
 * Content collections for Skillloom (`nexus` template).
 *
 * - `skills`:  src/content/skills/*.md   -> /skills/<slug>/ and `/` hero patchbay
 * - `bundles`: src/content/bundles/*.json -> /bundles/ and `/` Pro bundles section
 * - `blog`:    src/content/blog/*.md     -> /blog/<slug>/ and /blog/rss.xml
 * - `authors`: src/content/authors/*.json -> /about/ and blog bylines
 * - `legal`:   src/content/legal/*.md    -> /privacy/, /terms/, /refund/
 */
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const prose = () => z.string().transform(typo);

export const skillKinds = ['Skill', 'MCP Server', 'Workflow'] as const;
export const skillCategories = [
  'Database & SQL',
  'Web & Accessibility',
  'CI & Release',
  'Refactoring & AST',
  'Testing & QA',
  'API & Protocols',
  'Frontend & Docs',
  'Security & Supply Chain',
] as const;

export const diagramVariants = ['budget', 'sandbox', 'schema', 'boundary'] as const;

const md = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.md' });
const json = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*.json' });

const schemaParam = z.object({
  name: z.string(),
  type: z.string(),
  required: z.boolean().default(true),
  description: prose(),
  enumValues: z.array(z.string()).optional(),
});

/** Audited skills, MCP protocol servers & deterministic workflows → /skills/<slug>/ */
const skills = defineCollection({
  loader: md('skills'),
  schema: z.object({
    title: prose(),
    summary: z.string().min(45).max(200).transform(typo),
    kind: z.enum(skillKinds),
    category: z.enum(skillCategories),
    tier: z.enum(['Free', 'Pro']).default('Free'),
    version: z.string(),
    tokens: z.number().int().min(80).max(500),
    sha256: z.string().length(64),
    publisher: prose(),
    verifiedPublisher: z.boolean().default(true),
    heroFeatured: z.boolean().default(false),
    featuredOrder: z.number().int().default(100),
    updated: z.coerce.date(),
    toolName: z.string(),
    capabilities: z.object({
      filesystem: z.enum(['none', 'read-only', 'workspace-write']),
      network: z.enum(['none', 'allowlist']),
      networkHosts: z.array(z.string()).default([]),
      secrets: z.array(z.string()).default([]),
    }),
    inputParams: z.array(schemaParam).min(2),
    sampleArgs: z.record(z.string(), z.unknown()),
    trace: z.object({
      trigger: z.object({
        prompt: z.string(),
        matchedRule: z.string(),
        latencyMs: z.number().int().positive(),
      }),
      toolCall: z.object({
        callId: z.string(),
        latencyMs: z.number().int().positive(),
        payload: z.record(z.string(), z.unknown()),
      }),
      verdict: z.object({
        status: z.enum(['PASS', 'WARN_GUARDED', 'PATCH_READY']),
        latencyMs: z.number().int().positive(),
        output: z.record(z.string(), z.unknown()),
      }),
    }),
    prompts: z.array(z.string()).min(2).max(4),
    affiliatePartnerId: z.string().optional(),
  }),
});

/** Commercial Pro workflow & skill bundles → /bundles/ */
const bundles = defineCollection({
  loader: json('bundles'),
  schema: z.object({
    id: z.string(),
    name: prose(),
    tagline: prose(),
    price: z.number().positive(),
    billingLabel: prose(),
    licenseScope: prose(),
    featured: z.boolean().default(false),
    order: z.number().int(),
    skills: z.array(reference('skills')).min(3),
    highlights: z.array(prose()).min(4),
    deliverables: z.array(prose()).min(3),
    ctaLabel: prose(),
  }),
});

/** Technical essays → /blog/<slug>/ */
const blog = defineCollection({
  loader: md('blog'),
  schema: z.object({
    title: prose(),
    description: z.string().min(50).max(200).transform(typo),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('authors'),
    tags: z.array(prose()).min(2),
    diagram: z.enum(diagramVariants).default('budget'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** Registry maintainers & essay authors → /about/ & /blog/ */
const authors = defineCollection({
  loader: json('authors'),
  schema: z.object({
    name: prose(),
    role: prose(),
    handle: z.string(),
    bio: prose(),
    focus: z.string(),
    order: z.number().int().default(100),
  }),
});

/** Legal policies → /privacy/, /terms/, /refund/ */
const legal = defineCollection({
  loader: md('legal'),
  schema: z.object({
    title: prose(),
    description: z.string().min(40).max(200).transform(typo),
    updated: z.coerce.date(),
  }),
});

export const collections = { skills, bundles, blog, authors, legal };
