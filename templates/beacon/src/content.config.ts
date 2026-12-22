/**
 * Content collections for the `beacon` template.
 * Every folder or JSON file in `src/content/` is validated at build time.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

/** Technical probe maps & encryption architecture SVGs drawn by src/components/TelemetrySvg.astro. */
export const diagrams = [
  'quorum-mesh',
  'tls-chain',
  'escalation-tree',
  'envelope-kms',
  'evidence-ledger',
  'bgp-anycast',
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
    cover: z.enum(diagrams).default('quorum-mesh'),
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

/** Side-rail engineering capability dossiers on / */
const features = defineCollection({
  loader: list('src/content/features.json'),
  schema: z.object({
    position: z.number(),
    code: z.string(),
    title: text(),
    body: text(),
    diagram: z.enum(diagrams),
    size: z.enum(['wide', 'normal']).default('normal'),
    telemetry: z
      .array(
        z.object({
          status: z.enum(['OK', 'DEG', 'INFO']),
          label: z.string(),
          value: z.string(),
        }),
      )
      .min(2),
  }),
});

/** Multi-region 90-day probe telemetry profiles for HeartbeatScrubber.astro */
const probes = defineCollection({
  loader: list('src/content/probes.json'),
  schema: z.object({
    position: z.number(),
    id: z.string(),
    label: z.string(),
    pops: z.string(),
    sla90d: z.string(),
    baseLatencyMs: z.number().int().positive(),
    jitterSeed: z.number().int(),
    checksPerDay: z.number().int().positive(),
    tlsDaysRemaining: z.number().int().positive(),
    degradedDays: z.array(
      z.object({
        day: z.number().int().min(1).max(90),
        dateLabel: z.string(),
        incidentId: z.string(),
        uptimePct: z.string(),
        p95Ms: z.number().int().positive(),
        failedChecks: z.number().int().positive(),
        headline: text(),
        summary: text(),
        timeline: z
          .array(
            z.object({
              time: z.string(),
              stage: z.string(),
              detail: text(),
            }),
          )
          .min(3),
      }),
    ),
  }),
});

/** Core monitored services on /status/ and home preview */
const services = defineCollection({
  loader: list('src/content/services.json'),
  schema: z.object({
    position: z.number(),
    id: z.string(),
    name: text(),
    group: text(),
    status: z.enum(['operational', 'degraded']),
    uptime90d: z.string(),
    p50Ms: z.number().int().positive(),
    p95Ms: z.number().int().positive(),
    intervalSec: z.number().int().positive(),
    quorumSpec: z.string(),
    note: text(),
  }),
});

/** Resolved historical incident postmortems on /status/ */
const incidents = defineCollection({
  loader: json('incidents'),
  schema: z.object({
    order: z.number(),
    code: z.string(),
    title: text(),
    dateLabel: z.string(),
    duration: z.string(),
    severity: z.enum(['minor', 'degraded', 'advisory']),
    affectedServices: z.array(text()).min(1),
    quorumVote: z.string(),
    rootCause: text(),
    remediation: text(),
    timeline: z
      .array(
        z.object({
          time: z.string(),
          actor: z.string(),
          event: text(),
        }),
      )
      .min(3),
  }),
});

/** Continuous security & compliance controls on /trust/ */
const controls = defineCollection({
  loader: list('src/content/controls.json'),
  schema: z.object({
    position: z.number(),
    id: z.string(),
    domain: z.enum(['Cryptography', 'Access & Identity', 'Probe Isolation', 'Incident & Continuity']),
    title: text(),
    specification: text(),
    evidenceArtifact: z.string(),
    cadence: z.string(),
    status: z.enum(['verified', 'scheduled']),
  }),
});

/** Sub-processor register on /trust/ */
const subprocessors = defineCollection({
  loader: list('src/content/subprocessors.json'),
  schema: z.object({
    position: z.number(),
    id: z.string(),
    vendor: text(),
    url: z.url(),
    purpose: text(),
    dataScope: text(),
    region: text(),
    safeguard: text(),
  }),
});

export const collections = {
  blog,
  changelog,
  legal,
  team,
  plans,
  compare,
  faq,
  logos,
  features,
  probes,
  services,
  incidents,
  controls,
  subprocessors,
};
