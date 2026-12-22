/**
 * Content collections for Airwave (Nightband).
 * Every folder or JSON file under src/content is validated here at build time.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { typo } from './lib/typo';

const text = () => z.string().transform(typo);

/** Geometric line-drawn sleeve plates rendered by src/components/SleeveArt.astro. */
export const sleeves = [
  'oscilloscope',
  'tonearm',
  'ribbon-mic',
  'patchbay',
  'tape-reel',
  'shortwave',
] as const;

export const seriesIds = ['main-desk', 'field-tape', 'late-shift'] as const;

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

/** Podcast episodes → /episodes/<slug>/ and /episodes/rss.xml */
const episodes = defineCollection({
  loader: md('episodes'),
  schema: z.object({
    title: text(),
    episodeNumber: z.number().int().positive(),
    season: z.number().int().positive().default(4),
    series: z.enum(seriesIds),
    description: z.string().min(50).max(220).transform(typo),
    date: z.coerce.date(),
    duration: z.string(),
    /** Optional real .mp3/.m4a URL or /audio/file.mp3 path. Empty = Web Audio studio synth fallback. */
    audioUrl: z.string().default(''),
    /** Root frequency in Hz for the Web Audio demo synth chord when audioUrl is empty. */
    synthHz: z.number().positive().default(146.83),
    sleeve: z.enum(sleeves).default('oscilloscope'),
    host: reference('hosts'),
    guest: reference('guests'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    bonusNote: text().optional(),
    chapters: z
      .array(
        z.object({
          time: z.string(),
          title: text(),
          summary: text().optional(),
        }),
      )
      .min(3),
    picks: z
      .array(
        z.object({
          title: text(),
          maker: text(),
          kind: z.enum(['Gear', 'Book', 'Record', 'Tool']),
          note: text(),
          href: z.string(),
          sponsored: z.boolean().default(false),
        }),
      )
      .default([]),
    transcript: z
      .array(
        z.object({
          time: z.string(),
          speaker: text(),
          role: z.enum(['Host', 'Guest', 'Field']).default('Host'),
          text: text(),
        }),
      )
      .min(6),
  }),
});

/** Recurring show formats → src/content/series.json */
const series = defineCollection({
  loader: list('src/content/series.json'),
  schema: z.object({
    id: z.enum(seriesIds),
    position: z.number(),
    title: text(),
    code: text(),
    cadence: text(),
    typicalLength: text(),
    sleeve: z.enum(sleeves),
    summary: text(),
  }),
});

/** Episode guests → src/content/guests/*.json */
const guests = defineCollection({
  loader: json('guests'),
  schema: z.object({
    name: text(),
    role: text(),
    workshop: text(),
    city: text(),
    bio: text(),
    website: z.string().optional(),
  }),
});

/** Studio hosts & producers → src/content/hosts/*.json */
const hosts = defineCollection({
  loader: json('hosts'),
  schema: z.object({
    name: text(),
    role: text(),
    desk: text(),
    bio: text(),
    signalChain: text(),
    order: z.number().default(100),
  }),
});

/** Listener membership tiers → src/content/plans/*.json */
const plans = defineCollection({
  loader: json('plans'),
  schema: z.object({
    id: z.string(),
    name: text(),
    badge: text(),
    blurb: text(),
    monthly: z.number(),
    annual: z.number(),
    perks: z.array(text()).min(3),
    cta: text(),
    featured: z.boolean().default(false),
    order: z.number(),
  }),
});

/** Weekly broadcast timetable → src/content/schedule.json */
const schedule = defineCollection({
  loader: list('src/content/schedule.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    day: text(),
    utcTime: z.string(),
    utcHour: z.number().min(0).max(23),
    title: text(),
    series: z.enum(seriesIds),
    mode: z.enum(['Live Stream', 'New Tape', 'Club Feed', 'Encore']),
    host: text(),
    summary: text(),
  }),
});

/** Frequently asked questions → src/content/faq.json */
const faq = defineCollection({
  loader: list('src/content/faq.json'),
  schema: z.object({
    id: z.string(),
    position: z.number(),
    question: text(),
    answer: text(),
    on: z.array(z.enum(['membership', 'sponsors'])),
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

export const collections = {
  episodes,
  series,
  guests,
  hosts,
  plans,
  schedule,
  faq,
  legal,
};
