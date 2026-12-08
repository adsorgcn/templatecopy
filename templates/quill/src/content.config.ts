/**
 * Content collections — what each kind of content looks like.
 *
 *   src/content/posts/*.md      essays (one file = one article)
 *   src/content/authors/*.md    contributors (file name = the id used in posts)
 *   src/content/topics/*.json   topics (file name = the id and the URL)
 *   src/content/episodes/*.md   podcast episodes
 *   src/content/pages/*.md      privacy, terms, refund … (file name = URL)
 *
 * The build stops with a clear message if a required field is missing.
 */
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** The six cover-plate designs. Pick one per essay; every plate is drawn from the essay's slug. */
export const plateStyles = ['rings', 'hatch', 'tide', 'drops', 'leaves', 'glyph'] as const;

/** Proofreader's marks used as topic emblems. */
export const proofMarks = ['pilcrow', 'caret', 'stet', 'circle', 'transpose', 'hash'] as const;

const link = z.object({ label: z.string(), href: z.string() });

/** Essays. */
const essayCollection = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/[^_]*.md' }),
  schema: z.object({
    title: z.string().max(110),
    /** The standfirst under the headline. Also used as the meta description. */
    dek: z.string().min(40).max(240),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('authors'),
    topic: reference('topics'),
    plate: z.object({
      style: z.enum(plateStyles),
      /** Only for style "glyph": the character drawn on the plate. */
      glyph: z.string().max(2).optional(),
      /** Describes the plate for screen readers and appears as its caption. */
      caption: z.string().min(8),
    }),
    /** true = shown as the lead story on the home page (the newest one wins). */
    lead: z.boolean().default(false),
    /** A short editor's note written in the margin next to the essay on the home page and archive. */
    marginNote: z.string().max(90).optional(),
    /** Affiliate or sponsored recommendations shown on "the shelf" at the end of the essay. */
    shelf: z
      .array(
        z.object({
          title: z.string(),
          maker: z.string(),
          note: z.string(),
          href: z.url(),
          kind: z.enum(['affiliate', 'sponsored']).default('affiliate'),
        }),
      )
      .default([]),
    draft: z.boolean().default(false),
  }),
});

/** Contributors. */
const authorCollection = defineCollection({
  loader: glob({ base: './src/content/authors', pattern: '**/[^_]*.md' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    /** One sentence for cards. The Markdown body is the full biography. */
    short: z.string().max(200),
    location: z.string().optional(),
    since: z.number().int().optional(),
    plate: z.enum(plateStyles).default('hatch'),
    links: z.array(link).default([]),
  }),
});

/** Topics. */
const topicCollection = defineCollection({
  loader: glob({ base: './src/content/topics', pattern: '**/[^_]*.json' }),
  schema: z.object({
    name: z.string(),
    mark: z.enum(proofMarks),
    summary: z.string().max(180),
    /** A longer introduction shown at the top of the topic page. */
    intro: z.string(),
    order: z.number().default(99),
  }),
});

/** Podcast episodes. */
const episodeCollection = defineCollection({
  loader: glob({ base: './src/content/episodes', pattern: '**/[^_]*.md' }),
  schema: z.object({
    title: z.string(),
    number: z.number().int().positive(),
    published: z.coerce.date(),
    /** "42:18" or "1:04:30" */
    duration: z.string().regex(/^(\d+:)?\d{1,2}:\d{2}$/),
    summary: z.string().min(40).max(260),
    host: reference('authors'),
    guest: z.object({ name: z.string(), role: z.string() }),
    topic: reference('topics').optional(),
    chapters: z.array(z.object({ at: z.string(), title: z.string() })).default([]),
    /** Path to the audio file, e.g. "/audio/episode-04.mp3" (put it in public/audio/). Empty = show listening links only. */
    audio: z.string().optional(),
  }),
});

/** Legal and policy pages. */
const pageCollection = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/[^_]*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().min(20),
    updated: z.coerce.date(),
  }),
});

export const collections = { posts: essayCollection, authors: authorCollection, topics: topicCollection, episodes: episodeCollection, pages: pageCollection };
