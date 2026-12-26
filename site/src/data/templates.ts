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
  { slug: 'atelier', demoBrand: 'Plumbline', ground: '#F4F1EA' },
  { slug: 'ledger', demoBrand: 'Clearbook', ground: '#F7F4EE' },
  { slug: 'roster', demoBrand: 'Dayshift', ground: '#0D1014' },
  { slug: 'linen', demoBrand: 'Birchroom', ground: '#F8F4EC' },
  { slug: 'summit', demoBrand: 'Gridweek', ground: '#F4F4F0' },
  { slug: 'pocket', demoBrand: 'Sundial', ground: '#F6F6F3' },
  { slug: 'harbor', demoBrand: 'Tidehouse', ground: '#FAF9F5' },
  { slug: 'bistro', demoBrand: 'Ember & Salt', ground: '#FAF5EB' },
  { slug: 'parcel', demoBrand: 'Cornerstone', ground: '#F4F3EE' },
  { slug: 'airwave', demoBrand: 'Nightband', ground: '#0B0D10' },
  { slug: 'benchmark', demoBrand: 'Scalebench', ground: '#F4F5F7' },
  { slug: 'launchpad', demoBrand: 'Anvil', ground: '#0A0D0C' },
  { slug: 'forge', demoBrand: 'Kestrel Works', ground: '#F2F4F7' },
  { slug: 'counsel', demoBrand: 'Alder & Vance', ground: '#FAF8F3' },
  { slug: 'nexus', demoBrand: 'Skillloom', ground: '#0E1013' },
  { slug: 'foundry', demoBrand: 'Kerncraft', ground: '#F6F2E9' },
  { slug: 'beacon', demoBrand: 'Watchpost', ground: '#F5F6FA' },
  { slug: 'cipher', demoBrand: 'Nullproof', ground: '#08090B' },
  { slug: 'tempo', demoBrand: 'Iron & Cadence', ground: '#F6F6F4' },
  { slug: 'fleet', demoBrand: 'Grandtour', ground: '#F2F3F5' },
  { slug: 'timber', demoBrand: 'Joinery & Stone', ground: '#F6F3EE' },
  { slug: 'garage', demoBrand: 'BaySeven', ground: '#F7F7F4' },
  { slug: 'compass', demoBrand: 'Ridgeline', ground: '#F5F2EA' },
  { slug: 'gallery', demoBrand: 'Northlight', ground: '#FAF8F4' },
  { slug: 'gazette', demoBrand: 'Morningwire', ground: '#F7F6F1' },
  { slug: 'academy', demoBrand: 'Helvetia Institute', ground: '#F7F6F2' },
  { slug: 'canon', demoBrand: 'Northstar Manual', ground: '#101215' },
  { slug: 'arcade', demoBrand: 'Clockwork Harbor', ground: '#0C141B' },
  { slug: 'commons', demoBrand: 'Watershed Trust', ground: '#F7F6F1' },
  { slug: 'monogram', demoBrand: 'Henrik Lind', ground: '#F7F7F5' },
  { slug: 'apothecary', demoBrand: 'Linden & Mortar', ground: '#F5F2EA' },
  { slug: 'kennel', demoBrand: 'Briarhound Provisions', ground: '#FAF5EB' },
  { slug: 'cockpit', demoBrand: 'Watchtower Ops', ground: '#0A0E15' },
  { slug: 'airstrip', demoBrand: 'Northwind Charter Air', ground: '#F2F6FA' },
  { slug: 'cartograph', demoBrand: 'VeldMap Atlas', ground: '#F7F4EC' },
];

export const lookOf = (slug: string): TemplateLook | undefined => templates.find((t) => t.slug === slug);

/**
 * Screenshot sizes written by scripts/shoot.mjs into public/shots/.
 * This site shows one small desktop shot per template, so only these widths are made.
 */
export const SHOTS = {
  desktop: { width: 1440, height: 900, widths: [640, 960] },
} as const;
