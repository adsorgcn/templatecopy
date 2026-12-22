import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const plateEnum = z.enum(['quadrangle', 'mesh', 'dag', 'seal']);

const programs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/programs' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    degree: z.string(),
    tagline: z.string(),
    summary: z.string(),
    ects: z.number(),
    duration: z.string(),
    language: z.string(),
    annualTuitionEur: z.number(),
    tuitionNote: z.string(),
    intake: z.string(),
    chair: z.string(),
    plate: plateEnum,
    facilities: z.array(z.string()),
    outcomes: z.array(z.string()),
    modules: z.array(
      z.object({
        semester: z.string(),
        code: z.string(),
        title: z.string(),
        ects: z.number(),
        type: z.enum(['Core Lecture', 'Design Studio', 'Verification Lab', 'Thesis & Colloquium']),
      }),
    ),
    featured: z.boolean().default(false),
    order: z.number(),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    monographNo: z.string(),
    title: z.string(),
    subtitle: z.string(),
    authors: z.array(z.string()),
    lab: z.string(),
    journal: z.string(),
    volume: z.string(),
    year: z.number(),
    date: z.coerce.date(),
    doi: z.string(),
    pages: z.number(),
    license: z.string().default('CC BY 4.0 Open Monograph'),
    plate: plateEnum,
    keywords: z.array(z.string()),
    abstract: z.string(),
    bibtex: z.string(),
    apa: z.string(),
    artifactUrl: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const faculty = defineCollection({
  loader: file('src/content/faculty.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    title: z.string(),
    chair: z.string(),
    doctorate: z.string(),
    office: z.string(),
    officeHours: z.string(),
    researchAreas: z.array(z.string()),
    monographCount: z.number(),
    supervisingDoctoral: z.boolean(),
    bio: z.string(),
    order: z.number(),
  }),
});

const events = defineCollection({
  loader: file('src/content/events.json'),
  schema: z.object({
    id: z.string(),
    code: z.string(),
    kind: z.enum([
      'Public Colloquium',
      'Doctoral Defense & Jury',
      'Open Studio & Admissions Day',
      'Symposium',
    ]),
    title: z.string(),
    speaker: z.string(),
    affiliation: z.string(),
    dateIso: z.string(),
    displayDate: z.string(),
    time: z.string(),
    venue: z.string(),
    seatsNote: z.string(),
    summary: z.string(),
    order: z.number(),
  }),
});

const faq = defineCollection({
  loader: file('src/content/faq.json'),
  schema: z.object({
    id: z.string(),
    category: z.string(),
    question: z.string(),
    answer: z.string(),
    on: z.array(z.enum(['home', 'admissions'])),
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
  programs,
  research,
  faculty,
  events,
  faq,
  legal,
};
