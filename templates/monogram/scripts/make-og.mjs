// Generates public/og.png (1200x630 share plate) from a Swiss 4-column personal index & schematic SVG.
// Run after editing site.name or site.tagline in src/site.config.ts: npm run og
// All text is converted to SVG <path> outlines with opentype.js using static Fontsource WOFF packages,
// ensuring sharp renders identical crisp typography without relying on host system fonts.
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

const serifSemi = load('@fontsource/newsreader/files/newsreader-latin-600-normal.woff');
const serifItalic = load('@fontsource/newsreader/files/newsreader-latin-500-italic.woff');
const monoSemi = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-600-normal.woff');
const monoReg = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const { name, tagline, principal, availability } = site;
const words = tagline.trim().split(/\s+/);
const splitAt = Math.ceil(words.length / 2);
const line1 = words.slice(0, splitAt).join(' ');
const line2 = words.slice(splitAt).join(' ');

const maxW = 680;
const baseSize = 52;
const longest = Math.max(
  width(serifSemi, line1, baseSize, -0.3),
  width(serifItalic, line2, baseSize, -0.2),
  1,
);
const headlineSize = Math.min(baseSize, Math.floor((baseSize * maxW) / longest));

const utcTicks = Array.from({ length: 19 }, (_, i) => {
  const x = 68 + i * 38;
  const isOverlap = i >= 7 && i <= 14;
  const h = isOverlap ? 18 : 9;
  const color = isOverlap ? '#C8321E' : '#8B8E95';
  return `<line x1="${x}" y1="530" x2="${x}" y2="${530 - h}" stroke="${color}" stroke-width="${isOverlap ? 2.5 : 1}"/>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <!-- Light Reading Paper Ground -->
  <rect width="1200" height="630" fill="#F7F7F5"/>

  <!-- Outer Swiss Index Frame & 4-Column Hairlines -->
  <rect x="36" y="36" width="1128" height="558" fill="none" stroke="#121315" stroke-width="1.5"/>
  <line x1="318" y1="104" x2="318" y2="530" stroke="#D4D4CE" stroke-width="1"/>
  <line x1="600" y1="104" x2="600" y2="530" stroke="#D4D4CE" stroke-width="1"/>
  <rect x="816" y="104" width="348" height="426" fill="#ECECE8"/>
  <line x1="816" y1="36" x2="816" y2="594" stroke="#121315" stroke-width="1.5"/>
  <line x1="36" y1="104" x2="1164" y2="104" stroke="#121315" stroke-width="1.5"/>
  <line x1="36" y1="530" x2="1164" y2="530" stroke="#121315" stroke-width="1.5"/>

  <!-- Top Masthead Row -->
  <rect x="64" y="54" width="32" height="32" fill="#FFFFFF" stroke="#121315" stroke-width="1.5"/>
  <path d="M71 63V77M78 63V77M71 70H78M83 63V77H89" stroke="#121315" stroke-width="2" stroke-linecap="square" fill="none"/>
  ${text(monoSemi, name.toUpperCase(), 110, 76, 20, '#121315', 1.4)}
  ${text(monoReg, `INDEX ${principal.indexSpan} // ${principal.location.toUpperCase()}`, 376, 75, 13, '#52555C', 0.8)}
  <circle cx="844" cy="70" r="5" fill="#C8321E"/>
  ${text(monoSemi, availability.badge.toUpperCase(), 860, 75, 13, '#121315', 0.8)}

  <!-- Left 3 Columns: Dossier Header & Newsreader Statement -->
  ${text(monoSemi, '01 // PERSONAL DOSSIER · SYSTEMS & FRACTIONAL ADVISORY', 64, 154, 13, '#C8321E', 1.0)}
  ${text(serifSemi, line1, 64, 240, headlineSize, '#121315', -0.3)}
  ${text(serifItalic, line2, 64, 240 + Math.round(headlineSize * 1.18), headlineSize, '#121315', -0.2)}

  <!-- 3-Mode Paper Swatch Indicator & Practice Ledger -->
  <line x1="64" y1="368" x2="778" y2="368" stroke="#D4D4CE" stroke-width="1"/>
  ${text(monoReg, 'PAPER MODES', 64, 398, 12, '#52555C', 0.8)}
  <rect x="64" y="412" width="66" height="26" fill="#F7F7F5" stroke="#121315" stroke-width="1.2"/>
  ${text(monoSemi, 'LIGHT', 77, 429, 11.5, '#121315', 0.6)}
  <rect x="138" y="412" width="66" height="26" fill="#F2ECE0" stroke="#5A534A" stroke-width="1"/>
  ${text(monoReg, 'WARM', 153, 429, 11.5, '#1A1714', 0.6)}
  <rect x="212" y="412" width="66" height="26" fill="#101113" stroke="#121315" stroke-width="1"/>
  ${text(monoReg, 'DARK', 228, 429, 11.5, '#F2F2EE', 0.6)}

  ${text(monoReg, 'ENGAGEMENT FORMATS', 344, 398, 12, '#52555C', 0.8)}
  ${text(monoSemi, '90-MIN CRITIQUE · 2-WK AUDIT · 1D/WK RETAINER', 344, 429, 13.5, '#121315', 0.4)}

  <!-- UTC Overlap Scale -->
  ${text(monoReg, 'SYNCHRONOUS OVERLAP STRIP // UTC-8 TO UTC+9 VS CET (UTC+1)', 64, 488, 11.5, '#52555C', 0.8)}
  ${utcTicks}

  <!-- Right Column: Architectural Token Cascade & State Plate -->
  ${text(monoReg, 'PLATE 01 // TOKEN & STATE GEOMETRY', 844, 144, 12, '#52555C', 0.8)}
  <rect x="844" y="162" width="292" height="196" fill="#FFFFFF" stroke="#121315" stroke-width="1.2"/>
  <!-- Architectural grid inside schematic -->
  <line x1="844" y1="200" x2="1136" y2="200" stroke="#D4D4CE" stroke-width="1"/>
  ${text(monoReg, 'SEMANTIC LAYER -> SURFACE', 860, 185, 11, '#52555C', 0.6)}
  <!-- Nodes & connectors -->
  <rect x="866" y="222" width="72" height="32" fill="#F7F7F5" stroke="#121315" stroke-width="1.2"/>
  ${text(monoSemi, 'RAW.01', 878, 242, 11, '#121315', 0.4)}
  <line x1="938" y1="238" x2="974" y2="238" stroke="#121315" stroke-width="1.4"/>
  <circle cx="974" cy="238" r="4" fill="#C8321E"/>
  <rect x="984" y="222" width="130" height="32" fill="#ECECE8" stroke="#121315" stroke-width="1.2"/>
  ${text(monoSemi, '--paper-ink', 998, 242, 11.5, '#121315', 0.3)}

  <line x1="902" y1="254" x2="902" y2="306" stroke="#121315" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="902" y1="306" x2="984" y2="306" stroke="#C8321E" stroke-width="1.5"/>
  <circle cx="902" cy="306" r="4" fill="#121315"/>
  <rect x="984" y="290" width="130" height="32" fill="#121315"/>
  ${text(monoSemi, '--paper-accent', 996, 310, 11, '#FFFFFF', 0.3)}

  <!-- Right Column Dossier Metrics -->
  <line x1="844" y1="384" x2="1136" y2="384" stroke="#D4D4CE" stroke-width="1"/>
  ${text(monoReg, 'SELECTED PRINCIPAL WORK', 844, 410, 11.5, '#52555C', 0.8)}
  ${text(serifSemi, '5 Systems · 12 Yrs', 844, 448, 30, '#121315', -0.2)}
  <line x1="844" y1="468" x2="1136" y2="468" stroke="#D4D4CE" stroke-width="1"/>
  ${text(monoReg, 'HOME TIMEZONE', 844, 492, 11.5, '#52555C', 0.8)}
  ${text(monoSemi, 'UTC+1 · STOCKHOLM', 844, 516, 16, '#C8321E', 0.8)}

  <!-- Bottom Colophon Strip -->
  ${text(monoReg, `${site.company.legalName.toUpperCase()} // LIVING CV & ESSAY NOTEBOOK`, 64, 568, 13, '#121315', 0.8)}
  ${text(monoReg, 'MONOGRAM SPEC V1.0', 978, 568, 13, '#52555C', 0.8)}
</svg>`;

const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
