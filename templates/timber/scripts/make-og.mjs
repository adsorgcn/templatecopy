// Generates public/og.png (1200x630 share plate) from a Joiner's Millwork Elevation SVG.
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

const serifSemi = load('@fontsource/eb-garamond/files/eb-garamond-latin-600-normal.woff');
const serifItalic = load('@fontsource/eb-garamond/files/eb-garamond-latin-500-italic.woff');
const mono = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

// Mortise-and-tenon corner registration joint
const mortiseCorner = (x, y, dx, dy) =>
  `<rect x="${dx > 0 ? x : x - 14}" y="${dy > 0 ? y : y - 14}" width="14" height="14" fill="#EAE3D6" stroke="#1A1917" stroke-width="1.5"/>` +
  `<rect x="${dx > 0 ? x + 4 : x - 10}" y="${dy > 0 ? y + 4 : y - 10}" width="6" height="6" fill="#244A36"/>`;

const { name, tagline } = site;
const cut = tagline.includes(' and ') ? tagline.indexOf(' and ') + 5 : Math.ceil(tagline.length / 2);
const line1 = tagline.slice(0, cut).trim();
const rawLine2 = tagline.slice(cut).trim();
const line2 = rawLine2 + (rawLine2.endsWith('.') ? '' : '.');

const maxW = 700;
const baseSize = 64;
const size = Math.min(
  baseSize,
  Math.floor(
    (baseSize * maxW) /
      Math.max(width(serifSemi, line1, baseSize, -0.5), width(serifItalic, line2, baseSize, -0.5), 1),
  ),
);

const rulerTicks = Array.from({ length: 25 }, (_, i) => {
  const x = 68 + i * 44.5;
  const major = i % 4 === 0;
  const h = major ? 13 : 6;
  return `<line x1="${x.toFixed(1)}" y1="536" x2="${x.toFixed(1)}" y2="${536 - h}" stroke="${major ? '#1A1917' : '#555049'}" stroke-width="${major ? 1.5 : 1}"/>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <!-- Limestone Sheet Ground -->
  <rect width="1200" height="630" fill="#F6F3EE"/>
  <rect x="34" y="34" width="1132" height="562" fill="none" stroke="#1A1917" stroke-width="2"/>

  <!-- Right Raw Oak Millwork Schedule Panel -->
  <rect x="822" y="34" width="344" height="502" fill="#EAE3D6"/>
  <line x1="822" y1="34" x2="822" y2="596" stroke="#1A1917" stroke-width="2"/>
  <line x1="34" y1="112" x2="1166" y2="112" stroke="#1A1917" stroke-width="1.5"/>
  <line x1="34" y1="536" x2="1166" y2="536" stroke="#1A1917" stroke-width="1.5"/>

  <!-- Mortise-and-Tenon Corner Details -->
  ${mortiseCorner(34, 34, 1, 1)}
  ${mortiseCorner(1166, 34, -1, 1)}
  ${mortiseCorner(34, 596, 1, -1)}
  ${mortiseCorner(1166, 596, -1, -1)}

  <!-- Top Workshop Title Block -->
  <rect x="68" y="57" width="30" height="30" fill="#EAE3D6" stroke="#1A1917" stroke-width="1.75"/>
  <rect x="75" y="64" width="16" height="16" fill="#244A36"/>
  <circle cx="83" cy="72" r="2.2" fill="#FAF8F4"/>
  ${text(serifSemi, name, 112, 82, 30, '#1A1917', 0.2)}
  ${text(mono, 'SHEET J&S-01 // MILLWORK & STONE ELEVATION', 410, 79, 13, '#555049', 0.9)}

  <rect x="848" y="56" width="292" height="34" fill="#244A36"/>
  ${text(mono, 'KILN OAK MC 8.5% · FIXED SCHEDULE', 862, 78, 12.5, '#FAF8F4', 0.7)}

  <!-- Left Monograph Headline -->
  ${text(mono, '01 // ARCHITECTURAL JOINERY · EXTENSIONS · COURTYARDS', 68, 172, 13.5, '#9E4224', 1.2)}
  ${text(serifSemi, line1, 68, 266, size, '#1A1917', -0.4)}
  ${text(serifItalic, line2, 68, 266 + Math.round(size * 1.16), size, '#244A36', -0.2)}

  <!-- Terracotta Dimension Callout Line -->
  <line x1="68" y1="430" x2="768" y2="430" stroke="#9E4224" stroke-width="1.5"/>
  <line x1="68" y1="421" x2="68" y2="439" stroke="#9E4224" stroke-width="1.5"/>
  <line x1="768" y1="421" x2="768" y2="439" stroke="#9E4224" stroke-width="1.5"/>
  <rect x="292" y="415" width="252" height="30" fill="#F6F3EE" stroke="#D4CBB9" stroke-width="1"/>
  ${text(mono, 'SHADOW GAP 3.0 mm ± 0.5 mm', 307, 435, 13, '#9E4224', 0.7)}

  ${text(mono, 'SW-01 WHITE OAK   ·   SW-05 OOLITIC LIMESTONE   ·   SW-07 NHL2 LIME', 68, 488, 13.5, '#555049', 0.8)}

  <!-- Right Joinery Elevation Schematic & Swatches -->
  ${text(mono, 'CABINETRY ELEVATION // 1:20', 848, 150, 13, '#555049', 0.9)}
  <rect x="848" y="168" width="292" height="176" fill="#F6F3EE" stroke="#1A1917" stroke-width="1.5"/>
  <!-- Pantry & Island Millwork Elevation -->
  <rect x="866" y="188" width="76" height="136" fill="#EFEAE1" stroke="#1A1917" stroke-width="1.25"/>
  <line x1="904" y1="188" x2="904" y2="324" stroke="#1A1917" stroke-width="1"/>
  <rect x="954" y="246" width="168" height="10" fill="#D4CBB9" stroke="#1A1917" stroke-width="1.25"/>
  <rect x="958" y="256" width="160" height="68" fill="#EAE3D6" stroke="#1A1917" stroke-width="1.25"/>
  <line x1="1011" y1="256" x2="1011" y2="324" stroke="#1A1917" stroke-width="1"/>
  <line x1="1065" y1="256" x2="1065" y2="324" stroke="#1A1917" stroke-width="1"/>
  <!-- Fluted Oak Hood -->
  <rect x="992" y="188" width="92" height="40" fill="#EAE3D6" stroke="#1A1917" stroke-width="1.25"/>
  <line x1="1015" y1="188" x2="1015" y2="228" stroke="#555049" stroke-width="0.9"/>
  <line x1="1038" y1="188" x2="1038" y2="228" stroke="#555049" stroke-width="0.9"/>
  <line x1="1061" y1="188" x2="1061" y2="228" stroke="#555049" stroke-width="0.9"/>

  <!-- Material Swatch Chips -->
  <rect x="848" y="364" width="90" height="42" fill="#DFD4C0" stroke="#1A1917" stroke-width="1.2"/>
  <rect x="949" y="364" width="90" height="42" fill="#ECE7DC" stroke="#1A1917" stroke-width="1.2"/>
  <rect x="1050" y="364" width="90" height="42" fill="#5D4636" stroke="#1A1917" stroke-width="1.2"/>
  ${text(mono, 'SW-01 OAK', 859, 389, 10.5, '#1A1917', 0.4)}
  ${text(mono, 'SW-05 STONE', 955, 389, 10, '#1A1917', 0.3)}
  ${text(mono, 'SW-02 WALNUT', 1054, 389, 9.8, '#FAF8F4', 0.25)}

  <line x1="848" y1="428" x2="1140" y2="428" stroke="#D4CBB9" stroke-width="1"/>
  ${text(mono, 'TYPICAL PROGRAMME', 848, 454, 12, '#555049', 0.8)}
  ${text(serifSemi, '6 – 14 Weeks', 848, 496, 38, '#1A1917', -0.4)}
  ${text(mono, 'BENCH + SITE CONTRACT', 848, 518, 11.5, '#244A36', 0.8)}

  <!-- Bottom Millimeter Scale -->
  ${rulerTicks}
  ${text(mono, 'STROUDWATER TIMBER YARD // ARCHITECTURAL MILLWORK & MASONRY', 68, 574, 14, '#1A1917', 1)}
  ${text(mono, 'UNITS: MM / M2', 1010, 574, 14, '#555049', 1)}
</svg>`;

const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
