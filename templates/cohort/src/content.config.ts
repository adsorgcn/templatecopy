// Content collections: what fields each kind of content has.
// To add a course, teacher, post (etc.) just add one file to the matching
// folder in src/content/. The build stops with a clear message if a field is
// missing or has the wrong type.
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), href: z.string() });

// src/content/courses/<slug>.md
const courseFiles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/courses' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().min(40),
    track: z.string(), // free text, e.g. "Growth" — tracks become filters on /courses/
    level: z.enum(['beginner', 'intermediate', 'advanced']),
    teacher: reference('teachers'),
    price: z.number().nonnegative(),
    checkout: z.string().optional(), // own payment link; falls back to site.payments.checkoutUrl
    weeks: z.number().int().positive(),
    hoursPerWeek: z.number().positive().optional(),
    schedule: z.string(), // when the live sessions happen
    seats: z.number().int().positive().optional(),
    cohorts: z
      .array(z.object({ start: z.coerce.date(), seatsLeft: z.number().int().nonnegative() }))
      .default([]),
    outcomes: z.array(z.string()).min(3),
    audience: z.array(z.string()).min(2),
    notFor: z.array(z.string()).default([]),
    kit: z
      .array(
        z.object({
          name: z.string(),
          note: z.string(),
          href: z.string().optional(),
          sponsored: z.boolean().default(false),
        }),
      )
      .default([]),
    chapters: z
      .array(
        z.object({
          title: z.string(),
          summary: z.string(),
          lessons: z
            .array(
              z.object({
                title: z.string(),
                minutes: z.number().int().positive(),
                // id of a file in src/content/lessons/ (e.g. "search-traffic-from-zero/reading-a-results-page")
                preview: z.string().optional(),
              }),
            )
            .min(1),
        }),
      )
      .min(2),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

// src/content/lessons/<course-slug>/<lesson-slug>.md — free preview lessons
const lessonFiles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    course: reference('courses'),
    chapter: z.number().int().positive(),
    minutes: z.number().int().positive(),
  }),
});

// src/content/paths/<slug>.md — several courses in order, sold as a bundle
const pathFiles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/paths' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    outcome: z.string(),
    courses: z.array(reference('courses')).min(2),
    price: z.number().nonnegative(),
    checkout: z.string().optional(),
    order: z.number().default(100),
  }),
});

// src/content/teachers/<slug>.md
const teacherFiles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/teachers' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    location: z.string(),
    short: z.string(), // one-sentence bio for cards
    links: z.array(link).default([]),
    order: z.number().default(100),
  }),
});

// src/content/posts/<slug>.md — the journal (blog)
const postFiles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: reference('teachers'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// src/content/testimonials/<anything>.json
const testimonialFiles = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/testimonials' }),
  schema: z.object({
    quote: z.string(),
    name: z.string(),
    role: z.string(),
    course: reference('courses'),
    cohort: z.string(),
    result: z.string().optional(),
    order: z.number().default(100),
  }),
});

// src/content/faqs/<anything>.md — question in frontmatter, answer in the body
const faqFiles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/faqs' }),
  schema: z.object({
    question: z.string(),
    show: z.array(z.enum(['home', 'pricing', 'course'])).default(['home']),
    order: z.number().default(100),
  }),
});

// src/content/plans/<anything>.json — the cards on /pricing/
const planFiles = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/plans' }),
  schema: z.object({
    name: z.string(),
    blurb: z.string(),
    price: z.number().nonnegative(),
    pricePrefix: z.string().optional(), // e.g. "from"
    interval: z.string(), // e.g. "one-time", "per year"
    features: z.array(z.string()),
    cta: z.string(),
    // "checkout" uses the plan's own link or site.payments.checkoutUrl;
    // anything starting with "/" is a page on this site.
    action: z.string().default('checkout'),
    checkout: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

// src/content/legal/<slug>.md — becomes /<slug>/ (privacy, terms, refund …)
// Write %SITE_NAME%, %SITE_EMAIL%, %SITE_URL% or %REFUND_DAYS% in the text and
// the values from site.config.ts are filled in at build time.
const legalFiles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date(),
    order: z.number().default(100),
  }),
});

export const collections = {
  courses: courseFiles,
  lessons: lessonFiles,
  paths: pathFiles,
  teachers: teacherFiles,
  posts: postFiles,
  testimonials: testimonialFiles,
  faqs: faqFiles,
  plans: planFiles,
  legal: legalFiles,
};
