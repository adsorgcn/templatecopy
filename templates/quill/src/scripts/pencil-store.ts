/**
 * The reader's pencil keeps its marks in this browser only (localStorage).
 * Nothing is sent anywhere.
 */
export type PencilMark = {
  /** unique id */
  id: string;
  /** index of the paragraph or list item inside the essay */
  b: number;
  /** start / end character offsets inside that block */
  s: number;
  e: number;
  /** the quoted passage, used to re-find it if the essay is edited */
  q: string;
  /** the reader's note, if any */
  n?: string;
  /** when it was made (ms) */
  t: number;
};

export type PencilBook = Record<string, { title: string; url: string; marks: PencilMark[] }>;

const KEY = 'quill:pencil:v1';

export function readBook(): PencilBook {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function writeBook(book: PencilBook): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(book));
    return true;
  } catch {
    return false;
  }
}

export function countMarks(book: PencilBook): number {
  return Object.values(book).reduce((sum, entry) => sum + entry.marks.length, 0);
}

/** The whole commonplace book as Markdown, newest essay first. */
export function toMarkdown(book: PencilBook, siteName: string, origin: string): string {
  const entries = Object.values(book)
    .filter((e) => e.marks.length)
    .sort((a, b) => Math.max(...b.marks.map((m) => m.t)) - Math.max(...a.marks.map((m) => m.t)));
  const lines = [`# My commonplace book — ${siteName}`, ''];
  for (const entry of entries) {
    lines.push(`## ${entry.title}`, '', `${origin}${entry.url}`, '');
    for (const mark of [...entry.marks].sort((a, b) => a.b - b.b || a.s - b.s)) {
      lines.push(`> ${mark.q.replace(/\s+/g, ' ').trim()}`, '');
      if (mark.n) lines.push(`${mark.n.trim()}`, '');
    }
  }
  return lines.join('\n');
}
