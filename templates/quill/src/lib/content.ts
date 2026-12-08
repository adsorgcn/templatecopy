/**
 * Small helpers shared by the pages: sorted collections, dates, reading time,
 * related essays and a seeded random generator for the drawings.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export type Author = CollectionEntry<'authors'>;
export type Topic = CollectionEntry<'topics'>;
export type Episode = CollectionEntry<'episodes'>;

/** All published essays, newest first. Drafts show up only in `npm run dev`. */
export async function allPosts(): Promise<Post[]> {
  const list = await getCollection('posts', (entry) => import.meta.env.DEV || !entry.data.draft);
  return list.sort((a, b) => b.data.published.valueOf() - a.data.published.valueOf());
}

export async function allTopics(): Promise<Topic[]> {
  const list = await getCollection('topics');
  return list.sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));
}

export async function allAuthors(): Promise<Author[]> {
  const list = await getCollection('authors');
  return list.sort((a, b) => (a.data.since ?? 9999) - (b.data.since ?? 9999));
}

export async function allEpisodes(): Promise<Episode[]> {
  const list = await getCollection('episodes');
  return list.sort((a, b) => b.data.number - a.data.number);
}

/** Look-up tables so cards can print an author's name or a topic without extra queries. */
export async function directory() {
  const [authors, topics] = await Promise.all([allAuthors(), allTopics()]);
  const authorById = new Map(authors.map((a) => [a.id, a]));
  const topicById = new Map(topics.map((t) => [t.id, t]));
  return {
    authors,
    topics,
    author: (id: string) => authorById.get(id),
    topic: (id: string) => topicById.get(id),
  };
}

/** The lead story: the newest essay marked `lead: true`, otherwise the newest essay. */
export function pickLead(posts: Post[]): Post | undefined {
  return posts.find((p) => p.data.lead) ?? posts[0];
}

/** Reading time in minutes at 230 words a minute (margin notes included). */
export function readingMinutes(body = ''): number {
  const words = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`~\[\]()!-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

const longDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const shortDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const weekday = new Intl.DateTimeFormat('en-GB', { weekday: 'long', timeZone: 'UTC' });
const monthYear = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export const formatDate = (d: Date) => longDate.format(d);
export const formatShort = (d: Date) => shortDate.format(d);
export const formatWeekday = (d: Date) => weekday.format(d);
export const formatMonth = (d: Date) => monthYear.format(d);
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Essays on the same topic first, then by the same author, then the newest. */
export function relatedTo(post: Post, posts: Post[], count = 3): Post[] {
  const others = posts.filter((p) => p.id !== post.id);
  const score = (p: Post) =>
    (p.data.topic.id === post.data.topic.id ? 2 : 0) + (p.data.author.id === post.data.author.id ? 1 : 0);
  return others
    .map((p, i) => ({ p, s: score(p), i }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, count)
    .map((x) => x.p);
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? '';
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + last).toUpperCase();
}

/** "1:04:30" → 3870 seconds */
export function toSeconds(stamp: string): number {
  return stamp.split(':').reduce((acc, part) => acc * 60 + Number(part), 0);
}

/** ISO 8601 duration for structured data, e.g. PT42M18S. */
export function isoDuration(stamp: string): string {
  const total = toSeconds(stamp);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `PT${h ? `${h}H` : ''}${m}M${s}S`;
}

/** Two-digit folio numbers: 1 → "01". */
export const folio = (n: number) => String(n).padStart(2, '0');

/**
 * Seeded random numbers, so a drawing made from "the-case-for-margins" looks
 * the same on every build.
 */
export function seeded(seed: string) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let state = h >>> 0;
  const next = () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    range: (min: number, max: number) => min + (max - min) * next(),
    int: (min: number, max: number) => Math.floor(min + (max - min + 1) * next()),
    pick: <T>(items: readonly T[]) => items[Math.floor(next() * items.length)],
  };
}

/** Rounds numbers in SVG path data so the HTML stays small. */
export const r1 = (n: number) => Math.round(n * 10) / 10;

const numberWords = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
/** 5 → "five" (falls back to digits above twelve). */
export const inWords = (n: number) => numberWords[n] ?? String(n);
