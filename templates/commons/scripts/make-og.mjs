// Generates public/og.png (1200x630 share plate) from an architectural river-basin & open-ledger SVG.
// Run after editing site.name or site.tagline in src/site.config.ts: npm run og
// All text is converted to SVG <path> outlines with opentype.js using static Fontsource WOFF packages.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';
import opentype from 'opentype.js';
import { site } from '../src/site.config.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const load = (file) => {
  const buf = readFileSync(join(root, 'node_modules', file));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteLength));
};

const serifBold = load('@fontsource/lora/files/lora-latin-700-normal.woff');
const serifItalic = load('@fontsource/lora/files/lora-latin-600-italic.woff');
const mono = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const cornerTick = (cx, cy) =>
  `<line x1="${cx - 8}" y1="${cy}" x2="${cx + 8}" y2="${cy}" stroke="#151D21" stroke-width="2"/>` +
  `<line x1="${cx}" y1="${cy - 8}" x2="${cx}" y2="${cy + 8}" stroke="#151D21" stroke-width="2"/>`;

const { name, tagline } = site;
const words = tagline.split(/\s+/);
const third = Math.ceil(words.length / 3);
const line1 = words.slice(0, third).join(' ');
const line2 = words.slice(third, third * 2).join(' ');
const line3 = words.slice(third * 2).join(' ');

const maxW = 700;
const baseSize = 54;
const longest = Math.max(
  width(serifBold, line1, baseSize, 0.2),
  width(serifBold, line2, baseSize, 0.2),
  width(serifItalic, line3, baseSize, 0.2),
  1,
);
const size = Math.min(baseSize, Math.floor((baseSize * maxW) / longest));

const scaleTicks = Array.from({ length: 25 }, (_, i) => {
  const x = 68 + i * 44;
  const major = i % 4 === 0;
  const h = major ? 14 : 7;
  return `<line x1="${x}" y1="538" x2="${x}" y2="${538 - h}" stroke="${major ? '#151D21' : '#4A555B'}" stroke-width="${major ? 2 : 1}"/>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F7F6F1"/>
  <!-- Civic Annual Report Outer Ledger Border -->
  <rect x="34" y="34" width="1132" height="562" fill="none" stroke="#151D21" stroke-width="2"/>
  <!-- Right Catchment Map & Audited Ledger Column -->
  <rect x="814" y="34" width="352" height="504" fill="#EAE7DD"/>
  <line x1="814" y1="34" x2="814" y2="596" stroke="#151D21" stroke-width="2"/>
  <line x1="34" y1="108" x2="1166" y2="108" stroke="#151D21" stroke-width="2"/>
  <line x1="34" y1="538" x2="1166" y2="538" stroke="#151D21" stroke-width="2"/>

  ${cornerTick(34, 34)}${cornerTick(1166, 34)}${cornerTick(34, 596)}${cornerTick(1166, 596)}
  ${cornerTick(814, 108)}${cornerTick(814, 538)}

  <!-- Top Masthead -->
  <rect x="68" y="55" width="34" height="34" fill="#FCFBF8" stroke="#151D21" stroke-width="2"/>
  <path d="M77 62 C77 71, 84 73, 85 83" stroke="#135D47" stroke-width="2.5" fill="none"/>
  <path d="M93 62 C93 71, 86 73, 85 83" stroke="#135D47" stroke-width="2.5" fill="none"/>
  <circle cx="85" cy="82" r="3" fill="#A65214"/>
  ${text(serifBold, name, 116, 82, 29, '#151D21', 0.3)}
  ${text(mono, 'OPEN LEDGER // FY 2026 · CC0 TELEMETRY', 416, 77, 13.5, '#4A555B', 0.7)}
  <rect x="842" y="55" width="296" height="34" fill="#135D47"/>
  ${text(mono, '84% FIELD · 11% DATA · 5% OPS', 858, 77, 13, '#FFFFFF', 0.6)}

  <!-- Left Editorial Headline -->
  ${text(mono, 'CHARTER REPORT // RIPARIAN RESTORATION & PUBLIC COMMONS', 68, 164, 13.5, '#A65214', 1.0)}
  ${text(serifBold, line1, 68, 248, size, '#151D21', 0.2)}
  ${text(serifBold, line2, 68, 248 + Math.round(size * 1.2), size, '#151D21', 0.2)}
  ${text(serifItalic, line3, 68, 248 + Math.round(size * 2.4), size, '#135D47', 0.2)}

  <!-- Proportional Audited Allocation Bar -->
  <line x1="68" y1="436" x2="774" y2="436" stroke="#CFCBC0" stroke-width="1.5"/>
  <rect x="68" y="452" width="588" height="24" fill="#135D47"/>
  <rect x="658" y="452" width="77" height="24" fill="#A65214"/>
  <rect x="737" y="452" width="37" height="24" fill="#151D21"/>
  ${text(mono, '84.0% BANK & FOOTPATH WORKS', 80, 469, 12.5, '#FFFFFF', 0.6)}
  ${text(mono, '11%', 682, 469, 12, '#FFFFFF', 0.4)}
  ${text(mono, '5%', 747, 469, 12, '#FFFFFF', 0.4)}
  ${text(mono, 'ALDERBROOK CATCHMENT · KESTREL MARSH · NORTHFORK WEIR', 68, 504, 14, '#4A555B', 0.8)}

  <!-- Right Hydrological Tributary Schematic -->
  ${text(mono, 'BASIN TELEMETRY // 3 CATCHMENTS', 842, 148, 13, '#4A555B', 0.8)}
  <rect x="842" y="164" width="296" height="178" fill="#FCFBF8" stroke="#151D21" stroke-width="2"/>
  <path d="M878 190 C888 230, 930 245, 978 274 C1018 298, 1054 312, 1106 322" stroke="#135D47" stroke-width="4" fill="none"/>
  <path d="M968 184 C962 218, 968 248, 978 274" stroke="#135D47" stroke-width="2.8" fill="none"/>
  <path d="M1072 192 C1058 236, 1038 278, 1032 298" stroke="#135D47" stroke-width="2.5" fill="none"/>
  <path d="M862 252 C900 256, 938 262, 978 274" stroke="#135D47" stroke-width="2.2" stroke-dasharray="5 3" fill="none"/>
  <!-- Live sensor pins -->
  <circle cx="886" cy="202" r="6" fill="#A65214" stroke="#FCFBF8" stroke-width="2"/>
  <circle cx="978" cy="274" r="7" fill="#135D47" stroke="#FCFBF8" stroke-width="2"/>
  <circle cx="1064" cy="208" r="6" fill="#A65214" stroke="#FCFBF8" stroke-width="2"/>
  <circle cx="1088" cy="318" r="6" fill="#135D47" stroke="#FCFBF8" stroke-width="2"/>
  ${text(mono, 'DO 9.4 MG/L · LIVE CC0', 858, 326, 12, '#151D21', 0.5)}

  <!-- Audited Readouts -->
  <line x1="842" y1="366" x2="1138" y2="366" stroke="#CFCBC0" stroke-width="1.5"/>
  ${text(mono, 'WILLOW REVETMENT & FOOTPATHS', 842, 390, 12.5, '#4A555B', 0.7)}
  ${text(serifBold, '4,820 Metres Restored', 842, 430, 26, '#151D21', 0.2)}
  <line x1="842" y1="452" x2="1138" y2="452" stroke="#CFCBC0" stroke-width="1.5"/>
  ${text(mono, 'SOLAR DISSOLVED-OXYGEN BUOYS', 842, 476, 12.5, '#4A555B', 0.7)}
  ${text(serifBold, '19 CC0 Stations Live', 842, 516, 26, '#135D47', 0.2)}

  <!-- Bottom Scale -->
  ${scaleTicks}
  ${text(mono, 'WATERSHED RIPARIAN & OPEN WATER TRUST // PENNY-FOR-PENNY LEDGER', 68, 574, 14, '#151D21', 0.8)}
  ${text(mono, 'SCALE 1:25000', 1020, 574, 14, '#4A555B', 0.8)}
</svg>`;

const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
