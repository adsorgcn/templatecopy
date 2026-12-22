/**
 * Builds `public/og.png` (1200×630 share card) from an architectural SVG composition.
 * Run whenever `name`, `tagline` or `coordinates` change in `src/site.config.ts`:
 *   npm run og
 *
 * Every glyph is converted into outline `<path>` data with `opentype.js` using the
 * local `@fontsource/cormorant-garamond` and `@fontsource/jetbrains-mono` files,
 * so the rendered PNG is identical on any machine without system fonts.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';
import opentype from 'opentype.js';
import { site } from '../src/site.config.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const loadFont = (relPath) => {
  const buf = readFileSync(join(root, 'node_modules', relPath));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};

const serif = loadFont('@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff');
const serifItalic = loadFont('@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-italic.woff');
const mono = loadFont('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff');

const textPath = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const measure = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const { name, tagline, coordinates } = site;
// ASCII-safe coordinate readout for static mono woff glyphs
const coordAscii = coordinates.display
  .replace(/′/g, "'")
  .replace(/″/g, '"')
  .replace(/·/g, ' / ');

const cut = tagline.includes(',') ? tagline.indexOf(',') + 1 : Math.ceil(tagline.length / 2);
const line1 = tagline.slice(0, cut).trim();
const line2 = tagline.slice(cut).trim();

const railX = 340;
const contentX = 388;
const maxW = 1120 - contentX;
const baseSize = 72;
const fitSize = Math.min(
  baseSize,
  Math.floor(
    (baseSize * maxW) /
      Math.max(measure(serif, line1, baseSize, -0.8), measure(serifItalic, line2, baseSize, -0.6), 1),
  ),
);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="chalk" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FAF9F5"/>
      <stop offset="1" stop-color="#EFECE3"/>
    </linearGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#E3DECF" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#EFECE3" stop-opacity="0.9"/>
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#chalk)"/>
  <rect x="28" y="28" width="1144" height="574" fill="none" stroke="#162026" stroke-opacity="0.14" stroke-width="1"/>

  <!-- Left 4-col architectural rail panel -->
  <rect x="28" y="28" width="${railX - 28}" height="574" fill="#EFECE3" fill-opacity="0.65"/>
  <line x1="${railX}" y1="28" x2="${railX}" y2="602" stroke="#162026" stroke-opacity="0.22" stroke-width="1.2"/>

  <!-- Hollow copper rail ring -->
  <circle cx="${railX}" cy="242" r="9" fill="#FAF9F5" stroke="#984420" stroke-width="2.5"/>
  <circle cx="${railX}" cy="96" r="5" fill="#FAF9F5" stroke="#162026" stroke-opacity="0.4" stroke-width="1.2"/>

  <!-- Architectural sun azimuth arc & headland elevation inside left rail -->
  <g transform="translate(64, 152)">
    <rect x="0" y="0" width="236" height="310" fill="#FAF9F5" stroke="#162026" stroke-opacity="0.16" stroke-width="1"/>
    <rect x="0" y="218" width="236" height="92" fill="url(#sea)"/>
    <path d="M 18 218 A 100 100 0 0 1 218 218" fill="none" stroke="#984420" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="4 4"/>
    <circle cx="168" cy="134" r="6" fill="#FAF9F5" stroke="#984420" stroke-width="2"/>
    <!-- Headland granite contour & gable house -->
    <path d="M 0 232 Q 52 194 114 198 T 202 224 L 236 228" fill="#EFECE3" stroke="#162026" stroke-width="1.4"/>
    <path d="M 76 197 V 166 L 100 151 L 124 166 V 197" fill="#FAF9F5" stroke="#162026" stroke-width="1.5"/>
    <rect x="95" y="176" width="10" height="21" fill="none" stroke="#162026" stroke-width="1"/>
    <!-- Timber jetty & cedar sauna -->
    <line x1="154" y1="212" x2="216" y2="212" stroke="#162026" stroke-width="1.5"/>
    <line x1="170" y1="212" x2="170" y2="226" stroke="#162026" stroke-width="1.2"/>
    <line x1="204" y1="212" x2="204" y2="228" stroke="#162026" stroke-width="1.2"/>
    <rect x="182" y="196" width="22" height="16" fill="#FAF9F5" stroke="#984420" stroke-width="1.4"/>
    <!-- Water tide lines -->
    <line x1="18" y1="252" x2="218" y2="252" stroke="#162026" stroke-opacity="0.2" stroke-dasharray="6 4"/>
    <line x1="36" y1="274" x2="198" y2="274" stroke="#162026" stroke-opacity="0.16" stroke-dasharray="3 5"/>
  </g>

  <!-- Left rail top & bottom readouts -->
  ${textPath(mono, 'DIRECT STAY DESK', 64, 102, 13, '#984420', 2.2)}
  ${textPath(mono, '4 SEASONS / 0% PORTAL FEE', 64, 520, 12, '#505C64', 1.4)}
  ${textPath(mono, coordAscii, 64, 548, 12, '#162026', 1.1)}

  <!-- Right 8-column editorial statement -->
  ${textPath(mono, 'COASTAL GUESTHOUSE · JETTY SAUNA · SUPPER TABLE', contentX, 102, 13, '#505C64', 2.2)}
  ${textPath(serif, name, contentX, 178, 44, '#162026', -0.4)}
  <line x1="${contentX}" y1="202" x2="1120" y2="202" stroke="#162026" stroke-opacity="0.14"/>

  ${textPath(serif, line1, contentX, 304, fitSize, '#162026', -0.8)}
  ${textPath(serifItalic, line2, contentX, 390, fitSize, '#984420', -0.5)}

  <!-- Bottom architectural dimension bar -->
  <line x1="${contentX}" y1="498" x2="1120" y2="498" stroke="#162026" stroke-opacity="0.18"/>
  <line x1="${contentX}" y1="492" x2="${contentX}" y2="504" stroke="#984420" stroke-width="1.5"/>
  <line x1="1120" y1="492" x2="1120" y2="504" stroke="#984420" stroke-width="1.5"/>
  ${textPath(mono, 'RESERVE DIRECT  ·  WOOD-FIRED SAUNA INCLUDED  ·  LARDER BREAKFAST', contentX, 546, 13, '#505C64', 1.8)}
</svg>`;

writeFileSync(join(root, 'scripts/og.svg'), svg);
const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
