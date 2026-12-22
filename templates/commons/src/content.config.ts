import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob, file } from 'astro/loaders';

const plateEnum = z.enum([
  'basin-network',
  'willow-revetment',
  'telemetry-buoy',
  'allocation-plate',
]);

const basinEnum = z.enum([
  'Alderbrook Catchment',
  'Kestrel Marsh',
  'Northfork Weir',
]);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    summary: z.string(),
    basin: basinEnum,
    category: z.enum([
      'Bank Restoration',
      'Public Footpaths',
      'Open Water Telemetry',
      'Spawning Habitat',
    ]),
    status: z.enum(['Active Fieldwork', 'Funding Open', 'Telemetry Live']),
    targetUsd: z.number().positive(),
    fundedUsd: z.number().nonnegative(),
    metricLabel: z.string(),
    metricValue: z.string(),
    sensorsDeployed: z.number().int().nonnegative(),
    plate: plateEnum,
    reachTag: z.string(),
    grantCycle: z.string(),
    milestones: z.array(
      z.object({
        date: z.string(),
        title: z.string(),
        state: z.enum(['completed', 'active', 'scheduled']),
        note: z.string(),
      }),
    ),
    order: z.number().int(),
  }),
});

const dispatches = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/dispatches' }),
  schema: z.object({
    issueCode: z.string(),
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string(),
    authorRole: z.string(),
    basin: z.string(),
    tags: z.array(z.string()),
    plate: plateEnum,
    readingMinutes: z.number().int().positive(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const events = defineCollection({
  loader: file('./src/content/events.json'),
  schema: z.object({
    id: z.string(),
    code: z.string(),
    title: z.string(),
    date: z.string(),
    dayLabel: z.string(),
    time: z.string(),
    basin: basinEnum,
    kind: z.enum([
      'River Planting Saturday',
      'Water-Sampling Walk',
      'Annual Public Assembly',
      'Footpath Timber Day',
    ]),
    meetingPoint: z.string(),
    spotsLeft: z.number().int().nonnegative(),
    capacity: z.number().int().positive(),
    gearProvided: z.string(),
    summary: z.string(),
  }),
});

const tiers = defineCollection({
  loader: file('./src/content/tiers.json'),
  schema: z.object({
    id: z.string(),
    code: z.string(),
    name: z.string(),
    cadence: z.enum(['Monthly Steward', 'Single Contribution', 'Annual Watershed Patron']),
    amount: z.number().positive(),
    unit: z.string(),
    blurb: z.string(),
    physicalOutput: z.string(),
    features: z.array(z.string()),
    cta: z.string(),
    featured: z.boolean().default(false),
  }),
});

const ledger = defineCollection({
  loader: file('./src/content/ledger.json'),
  schema: z.object({
    id: z.string(),
    entryCode: z.string(),
    kind: z.enum(['income', 'disbursement']),
    date: z.string(),
    basin: z.string(),
    category: z.enum([
      'Field Bank & Footpath Works',
      'Open Water Sensor Network',
      'Independent Audit & Ops',
      'Steward Contributions',
      'Civic & Riparian Grants',
    ]),
    counterparty: z.string(),
    amountUsd: z.number().int().positive(),
    memo: z.string(),
  }),
});

const ratios = defineCollection({
  loader: file('./src/content/ratios.json'),
  schema: z.object({
    id: z.string(),
    fiscalYear: z.string(),
    totalReceiptsUsd: z.number().int().positive(),
    directGrantsUsd: z.number().int().positive(),
    fieldPct: z.number(),
    sensorPct: z.number(),
    opsPct: z.number(),
    willowMetres: z.number().int().nonnegative(),
    buoysActive: z.number().int().nonnegative(),
    auditNote: z.string(),
  }),
});

const trustees = defineCollection({
  loader: file('./src/content/trustees.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    role: z.string(),
    committee: z.string(),
    term: z.string(),
    compensation: z.string(),
    specialty: z.string(),
    conflictDeclaration: z.string(),
  }),
});

const faq = defineCollection({
  loader: file('./src/content/faq.json'),
  schema: z.object({
    id: z.string(),
    question: z.string(),
    answer: z.string(),
    on: z.array(z.enum(['home', 'donate', 'transparency'])),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    description: z.string(),
    updated: z.string(),
  }),
});

export const collections = {
  projects,
  dispatches,
  events,
  tiers,
  ledger,
  ratios,
  trustees,
  faq,
  legal,
};
