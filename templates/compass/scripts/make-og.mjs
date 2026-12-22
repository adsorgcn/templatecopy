// Generates public/og.png (1200x630 share plate) in the Ordnance Survey topographic field-atlas style.
// Run after editing site.name or site.tagline in src/site.config.ts: npm run og
// Converts all typography to SVG <path> outlines with opentype.js using static @fontsource/lora
// and @fontsource/jetbrains-mono WOFF files so sharp renders identically without system fonts.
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

const serifBold = load('@fontsource/lora/files/lora-latin-600-normal.woff');
const serifItalic = load('@fontsource/lora/files/lora-latin-500-italic.woff');
const mono = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const tick = (cx, cy) =>
  `<line x1="${cx - 8}" y1="${cy}" x2="${cx + 8}" y2="${cy}" stroke="#161916" stroke-width="1.5"/>` +
  `<line x1="${cx}" y1="${cy - 8}" x2="${cx}" y2="${cy + 8}" stroke="#161916" stroke-width="1.5"/>`;

const { name, tagline } = site;
const cut = tagline.includes(',') ? tagline.indexOf(',') + 1 : Math.ceil(tagline.length * 0.62);
const line1 = tagline.slice(0, cut).trim();
const raw2 = tagline.slice(cut).trim();
const line2 = raw2 ? (raw2.endsWith('.') ? raw2 : `${raw2}.`) : '';

const maxW = 700;
const baseSize = 54;
const size = Math.min(
  baseSize,
  Math.floor(
    (baseSize * maxW) /
      Math.max(width(serifBold, line1, baseSize, -1), width(serifItalic, line2 || ' ', baseSize, -0.5), 1),
  ),
);

const contours = [0, 1, 2, 3, 4]
  .map((i) => {
    const rx = 128 - i * 21;
    const ry = 76 - i * 12;
    return `<ellipse cx="998" cy="248" rx="${rx}" ry="${ry}" transform="rotate(-14 998 248)" fill="none" stroke="${i === 2 ? '#194D3C' : '#D2CBB9'}" stroke-width="${i === 2 ? '1.8' : '1.1'}"/>`;
  })
  .join('');

const scaleTicks = Array.from({ length: 21 }, (_, i) => {
  const x = 68 + i * 53.2;
  const h = i % 5 === 0 ? 13 : 6;
  return `<line x1="${x.toFixed(1)}" y1="538" x2="${x.toFixed(1)}" y2="${538 - h}" stroke="#161916" stroke-width="${i % 5 === 0 ? 1.5 : 1}"/>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F5F2EA"/>
  <rect x="34" y="34" width="1132" height="562" fill="none" stroke="#161916" stroke-width="2"/>
  <rect x="832" y="34" width="334" height="504" fill="#EAE4D6"/>
  <line x1="832" y1="34" x2="832" y2="596" stroke="#161916" stroke-width="2"/>
  <line x1="34" y1="110" x2="1166" y2="110" stroke="#161916" stroke-width="1.5"/>
  <line x1="34" y1="538" x2="1166" y2="538" stroke="#161916" stroke-width="1.5"/>

  ${tick(34, 34)}${tick(1166, 34)}${tick(34, 596)}${tick(1166, 596)}
  ${tick(832, 110)}${tick(832, 538)}

  <!-- Survey Title Block -->
  <circle cx="82" cy="72" r="16" fill="#FAF8F2" stroke="#161916" stroke-width="1.8"/>
  <polygon points="82,59 87,72 82,69 77,72" fill="#A63D1A"/>
  <polygon points="82,85 77,72 82,75 87,72" fill="#194D3C"/>
  ${text(serifBold, name.toUpperCase(), 112, 81, 25, '#161916', 2.2)}
  ${text(mono, "DATUM 46 14'N · 07 38'E // SHEET RL-01", 438, 78, 14, '#4E554E', 0.8)}
  <rect x="858" y="55" width="282" height="34" fill="#194D3C"/>
  ${text(mono, 'MAX 8 WALKERS · HUT TO HUT', 874, 77, 13.5, '#FFFFFF', 0.8)}

  <!-- Left Editorial Headline -->
  ${text(mono, 'FIELD ATLAS // ALPINE RIDGE & FJORD EXPEDITIONS', 68, 168, 14.5, '#A63D1A', 1.2)}
  ${text(serifBold, line1, 68, 258, size, '#161916', -0.8)}
  ${line2 ? text(serifItalic, line2, 68, 258 + Math.round(size * 1.22), size, '#194D3C', -0.4) : ''}

  <!-- Elevation Profile Strip -->
  <rect x="68" y="388" width="724" height="106" fill="#FAF8F2" stroke="#161916" stroke-width="1.5"/>
  <line x1="68" y1="442" x2="792" y2="442" stroke="#D2CBB9" stroke-width="1" stroke-dasharray="4 4"/>
  <path d="M 88 474 L 166 452 L 254 416 L 342 432 L 448 398 L 546 422 L 648 406 L 770 462 L 770 482 L 88 482 Z" fill="#194D3C" fill-opacity="0.14"/>
  <path d="M 88 474 L 166 452 L 254 416 L 342 432 L 448 398 L 546 422 L 648 406 L 770 462" fill="none" stroke="#194D3C" stroke-width="2.5"/>
  <circle cx="448" cy="398" r="5.5" fill="#A63D1A" stroke="#FAF8F2" stroke-width="2"/>
  <circle cx="254" cy="416" r="4" fill="#194D3C"/>
  <circle cx="648" cy="406" r="4" fill="#194D3C"/>
  ${text(mono, 'COL DES CRISTAUX · 2,840M', 462, 403, 12.5, '#A63D1A', 0.6)}
  ${text(mono, 'DAY 01', 88, 424, 11.5, '#4E554E', 0.6)}
  ${text(mono, 'DAY 08', 722, 424, 11.5, '#4E554E', 0.6)}

  <!-- Right Topographic Contour Plate -->
  ${text(mono, 'CONTOUR SURVEY // 1:25,000', 858, 146, 13.5, '#4E554E', 0.9)}
  <rect x="858" y="164" width="282" height="170" fill="#FAF8F2" stroke="#161916" stroke-width="1.5"/>
  ${contours}
  <path d="M 882 302 C 928 274, 962 252, 1002 246 C 1044 240, 1084 214, 1118 190" fill="none" stroke="#A63D1A" stroke-width="2.2" stroke-dasharray="6 4"/>
  <circle cx="1002" cy="246" r="5" fill="#A63D1A"/>

  <!-- Telemetry Callouts -->
  <line x1="858" y1="360" x2="1140" y2="360" stroke="#D2CBB9" stroke-width="1"/>
  ${text(mono, 'HIGH PASS DATUM', 858, 384, 12.5, '#4E554E', 0.8)}
  ${text(serifBold, '2,840 m', 858, 424, 36, '#161916', -0.5)}
  <line x1="858" y1="444" x2="1140" y2="444" stroke="#D2CBB9" stroke-width="1"/>
  ${text(mono, 'GRADE B+ · BASE PACK', 858, 468, 12.5, '#4E554E', 0.8)}
  ${text(serifBold, '6.8 kg · 8 berths', 858, 508, 28, '#A63D1A', -0.4)}

  <!-- Bottom Survey Scale -->
  ${scaleTicks}
  ${text(mono, 'VALSERINE · SKJOLD FJORD · CAIRNGATE · BASALT MESA', 68, 574, 14.5, '#161916', 1.1)}
  ${text(mono, 'CONTOUR 20M', 1024, 574, 14.5, '#4E554E', 1)}
</svg>`;

const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
