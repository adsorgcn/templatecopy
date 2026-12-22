// Generates public/og.png (1200x630 Swiss kunsthalle exhibition poster) from an inline SVG.
// Run after editing site.name or site.tagline in src/site.config.ts: npm run og
// All text is converted to SVG <path> outlines with opentype.js using the site's static
// Fontsource WOFF packages, so sharp renders identically without relying on system fonts.
import { readFileSync } from 'node:fs';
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

const serifSemi = load('@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff');
const serifMed = load('@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff');
const serifItalic = load('@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff');
const mono = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const { name, tagline } = site;
const cut = tagline.includes(',') ? tagline.indexOf(',') + 1 : Math.ceil(tagline.length * 0.42);
const raw1 = tagline.slice(0, cut).trim();
const raw2 = tagline.slice(cut).trim();
const words2 = raw2.split(/\s+/);
const mid = Math.ceil(words2.length / 2);
const line1 = raw1;
const line2 = words2.slice(0, mid).join(' ');
const line3 = words2.slice(mid).join(' ') + (raw2.endsWith('.') ? '' : '.');

const maxW = 680;
const baseSize = 68;
const widest = Math.max(
  width(serifMed, line1, baseSize, -1),
  width(serifItalic, line2, baseSize, -1),
  width(serifMed, line3, baseSize, -1),
  1,
);
const size = Math.min(baseSize, Math.floor((baseSize * maxW) / widest));
const track = (-1 * size) / baseSize;
const stepY = Math.round(size * 1.06);

const arcs = [26, 46, 66, 86]
  .map(
    (r) =>
      `<circle cx="984" cy="296" r="${r}" fill="none" stroke="#FAF8F4" stroke-width="1" opacity="0.58"/>`,
  )
  .join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#FAF8F4"/>
  <rect x="32" y="32" width="1136" height="566" fill="none" stroke="#131312" stroke-width="2"/>
  <rect x="804" y="108" width="364" height="426" fill="#EFECE5"/>
  <line x1="804" y1="32" x2="804" y2="598" stroke="#131312" stroke-width="1.5"/>
  <line x1="32" y1="108" x2="1168" y2="108" stroke="#131312" stroke-width="1.5"/>
  <line x1="32" y1="534" x2="1168" y2="534" stroke="#131312" stroke-width="1.5"/>

  <!-- Top Kunsthalle Header -->
  <rect x="68" y="55" width="30" height="30" fill="none" stroke="#131312" stroke-width="1.75"/>
  <polygon points="72,81 72,59 86,81" fill="#131312"/>
  <rect x="88" y="59" width="6" height="22" fill="#C4291C"/>
  ${text(serifSemi, name.toUpperCase(), 112, 80, 28, '#131312', 2.4)}
  ${text(mono, 'KUNSTHALLE & PRINT EDITIONS', 430, 77, 14, '#57544F', 1.1)}
  <rect x="832" y="54" width="308" height="32" fill="#C4291C"/>
  ${text(mono, 'ROOMS I-IV · 5500K DAYLIGHT', 850, 75, 13, '#FFFFFF', 1.1)}

  <!-- Left Exhibition Poster Typography -->
  <line x1="68" y1="158" x2="104" y2="158" stroke="#C4291C" stroke-width="2"/>
  ${text(mono, 'CATALOGUE & VIEWING ROOM // BASEL', 116, 163, 14, '#C4291C', 1.3)}
  ${text(serifMed, line1, 68, 242, size, '#131312', track)}
  ${text(serifItalic, line2, 68, 242 + stepY, size, '#C4291C', track)}
  ${text(serifMed, line3, 68, 242 + stepY * 2, size, '#131312', track)}

  <!-- 64mm Wall Didactic Plaque Strip -->
  <rect x="68" y="428" width="692" height="72" fill="#FAF8F4" stroke="#DAD5CA" stroke-width="1"/>
  <line x1="68" y1="428" x2="68" y2="500" stroke="#131312" stroke-width="2.5"/>
  ${text(mono, 'EXHIBITIONS · MONOGRAPHS · NUMBERED ARCHIVAL RAG EDITIONS', 90, 456, 13, '#131312', 1)}
  ${text(mono, 'ILLUMINATION: 5500K SKYLIGHT / 3000K TRACK / DARKROOM · SCALE 1.75M', 90, 482, 12.5, '#57544F', 0.9)}

  <!-- Right Framed Constructivist Artwork Plate -->
  <rect x="852" y="142" width="264" height="320" fill="#131312"/>
  <rect x="860" y="150" width="248" height="304" fill="#F5F2EB"/>
  <rect x="884" y="176" width="200" height="240" fill="#141413"/>
  ${arcs}
  <path d="M 984 210 A 86 86 0 0 1 1070 296 L 984 296 Z" fill="#C4291C"/>
  <line x1="984" y1="176" x2="984" y2="416" stroke="#FAF8F4" stroke-width="1.25"/>
  <line x1="884" y1="296" x2="1084" y2="296" stroke="#FAF8F4" stroke-width="1"/>
  ${text(mono, 'NL-ED-2026.01 · 140 X 110 CM', 862, 492, 12.5, '#57544F', 0.9)}

  <!-- Bottom Colophon -->
  ${text(mono, 'NORTHLIGHT KUNSTHALLE & EDITIONS TRUST', 68, 572, 14, '#131312', 1.2)}
  ${text(mono, 'ED. 01 / 30', 1034, 572, 14, '#57544F', 1.2)}
</svg>`;

const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
