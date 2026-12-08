/**
 * Reading the content collections in one place, so pages stay short.
 * Pages call these helpers instead of getCollection directly.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../site.config';
import { placeAll, type Placement } from './scope';

export type ToolEntry = CollectionEntry<'tools'>;
export type CategoryEntry = CollectionEntry<'categories'>;
export type ListEntry = CollectionEntry<'lists'>;
export type PostEntry = CollectionEntry<'posts'>;
export type EditorEntry = CollectionEntry<'editors'>;

export interface Tool extends Placement {
  id: string;
  data: ToolEntry['data'];
  entry: ToolEntry;
  category: CategoryEntry;
  signal: number;
  href: string;
  /** Where the Visit button goes: the affiliate link when there is one. */
  outUrl: string;
  isAffiliate: boolean;
}

/** The published formula. Change the weights here and every score updates. */
export const WEIGHTS = { quality: 0.4, value: 0.25, ease: 0.2, privacy: 0.15 } as const;

export function signalOf(s: ToolEntry['data']['scores']): number {
  const raw = s.quality * WEIGHTS.quality + s.value * WEIGHTS.value + s.ease * WEIGHTS.ease + s.privacy * WEIGHTS.privacy;
  return Math.round(raw * 10);
}

let categoryCache: CategoryEntry[] | undefined;
export async function getCategories(): Promise<CategoryEntry[]> {
  categoryCache ??= (await getCollection('categories')).sort((a, b) => a.data.order - b.data.order);
  return categoryCache;
}

export const sectorLabel = (c: CategoryEntry) => c.data.label ?? c.data.name.split(/[\s&]+/)[0];

let toolCache: Tool[] | undefined;
/** Every tool, sorted by signal (highest first), with its position on the scope. */
export async function getTools(): Promise<Tool[]> {
  if (toolCache) return toolCache;
  const [entries, categories] = await Promise.all([getCollection('tools'), getCategories()]);
  const byId = new Map(categories.map((c) => [c.id, c]));
  const placed = placeAll(
    entries.map((e) => ({ id: e.id, sector: byId.get(e.data.category.id)!.data.order, band: e.data.pricing })),
  );
  toolCache = entries
    .map((entry) => {
      const category = byId.get(entry.data.category.id);
      if (!category) throw new Error(`Tool "${entry.id}" points at a category that does not exist: ${entry.data.category.id}`);
      return {
        id: entry.id,
        data: entry.data,
        entry,
        category,
        signal: signalOf(entry.data.scores),
        href: `/tools/${entry.id}/`,
        outUrl: entry.data.affiliate ?? entry.data.website,
        isAffiliate: Boolean(entry.data.affiliate),
        ...placed.get(entry.id)!,
      };
    })
    .sort((a, b) => b.signal - a.signal || a.data.name.localeCompare(b.data.name));
  return toolCache;
}

export async function getTool(id: string): Promise<Tool> {
  const tool = (await getTools()).find((t) => t.id === id);
  if (!tool) throw new Error(`No tool with the id "${id}"`);
  return tool;
}

export const byNewest = (a: Tool, b: Tool) => b.data.added.getTime() - a.data.added.getTime();

/** Most recent test date across the directory: "the last sweep". */
export async function lastSweep(): Promise<Date> {
  const all = await getTools();
  return new Date(Math.max(...all.map((t) => t.data.tested.getTime())));
}

export async function getLists(): Promise<ListEntry[]> {
  return (await getCollection('lists')).sort((a, b) => b.data.updated.getTime() - a.data.updated.getTime());
}

export async function getPosts(): Promise<PostEntry[]> {
  return (await getCollection('posts')).sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}

export async function getEditors(): Promise<EditorEntry[]> {
  return (await getCollection('editors')).sort((a, b) => a.data.since - b.data.since || a.data.name.localeCompare(b.data.name));
}

export async function getEditor(id: string): Promise<EditorEntry> {
  const e = (await getEditors()).find((x) => x.id === id);
  if (!e) throw new Error(`No editor with the id "${id}"`);
  return e;
}

/* ---------- small formatting helpers ---------- */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** 2026-12-01 → "01 Dec 2026" (UTC, so builds are the same everywhere). */
export const fmtDate = (d: Date) => `${String(d.getUTCDate()).padStart(2, '0')} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
export const fmtMonth = (d: Date) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** ISO week number, used for "Sweep No. 49". */
export function weekNumber(d: Date): number {
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return Math.ceil(((t.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

export function readingMinutes(markdown = ''): number {
  const words = markdown.replace(/[#>*_`\-[\]()]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 230));
}

/** Replace {{site}}, {{email}} and {{url}} in legal pages with values from site.config.ts. */
export function fillTokens(text: string): string {
  return text
    .replaceAll('{{site}}', site.name)
    .replaceAll('{{email}}', site.email)
    .replaceAll('{{url}}', site.url.replace(/^https?:\/\//, ''));
}

export const tagLabel = (tag: string) => tag.replace(/-/g, ' ');
export const initials = (name: string) =>
  name
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('');

/** Same as fillTokens, for rendered HTML: the e-mail becomes a mailto link. */
export function fillTokensHtml(html: string): string {
  return fillTokens(html.replaceAll('{{email}}', `<a href="mailto:${site.email}">${site.email}</a>`));
}
