/**
 * Display extras for each template. The list itself, names, kinds and links come
 * from the repository's templates.json (see src/data/repo.ts); this file only adds
 * what templates.json does not carry.
 *
 * Adding a template: append one entry here with the same slug as in templates.json,
 * run `npm run shots -- ../templates <slug>`, rebuild. A template without an entry
 * or without screenshots still shows up, with a plain numbered tile.
 */

export interface TemplateLook {
  /** Folder name in templates/, demo subdomain and the word after the CLI. */
  slug: string;
  /** The fictional brand the demo is dressed as; used in image alt text. */
  demoBrand: string;
  /** Ground colour of the demo's first screen; sits behind its screenshot while it loads. */
  ground: string;
}

export const templates: TemplateLook[] = [
  { slug: 'radar', demoBrand: 'Sweepline', ground: '#F1EFE8' },
  { slug: 'lumen', demoBrand: 'Lampwright', ground: '#0A0908' },
  { slug: 'quill', demoBrand: 'Lampblack', ground: '#F5EFE4' },
  { slug: 'cohort', demoBrand: 'Fernstep', ground: '#F2ECDF' },
  { slug: 'manual', demoBrand: 'Halftick', ground: '#F3F3F1' },
  { slug: 'shelf', demoBrand: 'Fettlework', ground: '#F2ECE3' },
];

export const lookOf = (slug: string): TemplateLook | undefined => templates.find((t) => t.slug === slug);

/**
 * Screenshot sizes written by scripts/shoot.mjs into public/shots/.
 * This site shows one small desktop shot per template, so only these widths are made.
 */
export const SHOTS = {
  desktop: { width: 1440, height: 900, widths: [640, 960] },
} as const;
