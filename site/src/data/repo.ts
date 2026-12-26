/**
 * Read at build time from the repository this site lives in (site/ is one level
 * below the repository root): templates.json, and each template's folder for its
 * content collections and file count. Server-only: never import from a client script.
 *
 * The build runs from site/ (npm run build locally, working-directory: site in
 * .github/workflows/pages.yml), so the repository root is the parent of cwd.
 * Set TEMPLATECOPY_ROOT to point somewhere else.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { caseUrl, demoUrl, sourceUrl } from './cli';

export const repoRoot = resolve(process.env.TEMPLATECOPY_ROOT || join(process.cwd(), '..'));

const indexFile = join(repoRoot, 'templates.json');
if (!existsSync(indexFile)) {
  throw new Error(`templates.json not found at ${indexFile}. Build from site/ inside the repository, or set TEMPLATECOPY_ROOT.`);
}

/** One entry of templates.json, as the CLI prints it with --json. */
export interface IndexEntry {
  name: string;
  title: string;
  kind: { en: string; zh: string };
  earns: { en: string; zh: string };
  signature: { en: string; zh: string };
  demo: string;
  path: string;
  version: string;
}

/** The raw text of templates.json, for showing a real entry. */
export const indexText = readFileSync(indexFile, 'utf8');
export const index: IndexEntry[] = JSON.parse(indexText);

// The CLI skips the same names when it copies (bin/templatecopy.mjs).
const SKIP = new Set(['node_modules', 'dist', '.astro', '.wrangler', '.DS_Store']);

function countFiles(dir: string): number {
  let n = 0;
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name) || name.startsWith('.tmp')) continue;
    const p = join(dir, name);
    n += statSync(p).isDirectory() ? countFiles(p) : 1;
  }
  return n;
}

/** Folders and data files under src/content: one entry per collection. */
function collections(dir: string): string[] {
  const content = join(dir, 'src', 'content');
  if (!existsSync(content)) return [];
  return readdirSync(content)
    .filter((name) => !name.startsWith('.'))
    .map((name) => (statSync(join(content, name)).isDirectory() ? `${name}/` : name))
    .sort((a, b) => a.localeCompare(b));
}

export interface LibraryTemplate extends IndexEntry {
  /** Position in templates.json, from 0. */
  i: number;
  /** "001", "002" … */
  serial: string;
  /** Files the CLI copies. */
  files: number;
  /** src/content entries, folders end in "/". */
  collections: string[];
  caseUrl: string;
  demoUrl: string;
  sourceUrl: string;
}

export const library: LibraryTemplate[] = index.map((t, i) => {
  const dir = join(repoRoot, t.path);
  return {
    ...t,
    i,
    serial: String(i + 1).padStart(3, '0'),
    files: existsSync(dir) ? countFiles(dir) : 0,
    collections: existsSync(dir) ? collections(dir) : [],
    caseUrl: caseUrl(t.name),
    demoUrl: demoUrl(t.name),
    sourceUrl: sourceUrl(t.name),
  };
});

/** Read a file of the repository, or '' when it is missing. */
export const repoFile = (path: string) => {
  const p = join(repoRoot, path);
  return existsSync(p) ? readFileSync(p, 'utf8') : '';
};

/** How many templates there are, as a word: "six". */
const WORDS = [
  'no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
  'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty',
  'twenty-one', 'twenty-two', 'twenty-three', 'twenty-four', 'twenty-five', 'twenty-six', 'twenty-seven',
  'twenty-eight', 'twenty-nine', 'thirty', 'thirty-one', 'thirty-two', 'thirty-three', 'thirty-four',
  'thirty-five', 'thirty-six', 'thirty-seven', 'thirty-eight', 'thirty-nine', 'forty', 'forty-one', 'forty-two', 'forty-three', 'forty-four', 'forty-five',
];
export const countWord = (cap = false) => {
  const w = WORDS[library.length] ?? String(library.length);
  return cap ? w[0].toUpperCase() + w.slice(1) : w;
};
