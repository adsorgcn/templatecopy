// Builds public/og.png (1200×630 share image) in Swiss International Style poster geometry.
// Run after changing the conference name, tagline or dates in src/site.config.ts:
//   npm run og
// All text is converted into SVG vector outlines via opentype.js reading local
// @fontsource/oswald and @fontsource/ibm-plex-mono .woff files (zero system font reliance).
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';
import opentype from 'opentype.js';
import { site } from '../src/site.config.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const load = (file) => {
  const buf = readFileSync(join(root, 'node_modules', file));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};

const oswaldBold = load('@fontsource/oswald/files/oswald-latin-700-normal.woff');
const monoMed = load('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff');
const monoSemi = load('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};
const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const nameUpper = site.name.toUpperCase();
const taglineUpper = site.tagline.toUpperCase();

// Wrap tagline cleanly across two balanced lines
const words = taglineUpper.split(/\s+/);
const mid = Math.ceil(words.length / 2);
const line1 = words.slice(0, mid).join(' ');
const line2 = words.slice(mid).join(' ');

const maxW = 760;
const rawMax = Math.max(width(oswaldBold, line1, 66, -1), width(oswaldBold, line2, 66, -1), 1);
const headSize = Math.min(66, Math.floor((66 * maxW) / rawMax));

// 12-column Swiss poster dashed guidelines across 1200px (margin 56px, 12 cols)
const colW = (1200 - 112) / 12;
const gridLines = Array.from({ length: 13 }, (_, i) => {
  const x = (56 + i * colW).toFixed(1);
  return `<line x1="${x}" y1="0" x2="${x}" y2="630" stroke="#1635C8" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="4 4"/>`;
}).join('\n  ');

// Punch-card matrix on the right 4 columns
const punches = [
  [0, 0, '#1635C8'], [1, 0, '#0E111B'], [2, 0, 'none'],
  [0, 1, 'none'],    [1, 1, '#D63616'], [2, 1, '#1635C8'],
  [0, 2, '#1635C8'], [1, 2, 'none'],    [2, 2, '#1635C8'],
  [0, 3, '#0E111B'], [1, 3, '#1635C8'], [2, 3, 'none'],
]
  .map(([cx, cy, fill]) => {
    const x = 844 + cx * 104;
    const y = 148 + cy * 96;
    return fill === 'none'
      ? `<rect x="${x}" y="${y}" width="84" height="76" fill="none" stroke="#1635C8" stroke-width="2"/>`
      : `<rect x="${x}" y="${y}" width="84" height="76" fill="${fill}"/>`;
  })
  .join('\n  ');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F4F4F0"/>
  ${gridLines}
  <rect x="0" y="0" width="1200" height="10" fill="#1635C8"/>
  <rect x="56" y="44" width="1088" height="64" fill="#1635C8"/>
  <rect x="72" y="60" width="32" height="32" fill="#D63616"/>
  ${text(monoSemi, `${nameUpper} // EDITION ${site.event.edition}`, 120, 83, 20, '#F4F4F0', 1.5)}
  ${text(monoMed, `${site.event.datesLabel} · ${site.event.city}`, 730, 83, 18, '#F4F4F0', 1.2)}

  <line x1="56" y1="148" x2="808" y2="148" stroke="#1635C8" stroke-width="2"/>
  ${text(oswaldBold, nameUpper, 56, 266, 118, '#0E111B', -1.5)}
  <rect x="56" y="294" width="96" height="12" fill="#D63616"/>
  ${text(oswaldBold, line1, 56, 382, headSize, '#1635C8', -0.8)}
  ${text(oswaldBold, line2, 56, 456, headSize, '#1635C8', -0.8)}

  ${punches}

  <line x1="56" y1="534" x2="1144" y2="534" stroke="#0E111B" stroke-width="2"/>
  ${text(monoSemi, `${site.event.venueName.toUpperCase()} · 3 STAGES · CLASH-FREE TIMETABLE`, 56, 576, 18, '#0E111B', 1.2)}
  <rect x="934" y="550" width="210" height="40" fill="#D63616"/>
  ${text(monoSemi, 'PASSES & .ICS', 962, 576, 17, '#FFFFFF', 1.4)}
</svg>`;

writeFileSync(join(root, 'scripts/og.svg'), svg);
const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
