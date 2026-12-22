// Generates public/og.png (1200x630 share plate) from an architectural court & barbell schematic SVG.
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

const displayBold = load('@fontsource/oswald/files/oswald-latin-700-normal.woff');
const displaySemi = load('@fontsource/oswald/files/oswald-latin-600-normal.woff');
const mono = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const cornerTick = (cx, cy) =>
  `<line x1="${cx - 9}" y1="${cy}" x2="${cx + 9}" y2="${cy}" stroke="#141514" stroke-width="2"/>` +
  `<line x1="${cx}" y1="${cy - 9}" x2="${cx}" y2="${cy + 9}" stroke="#141514" stroke-width="2"/>`;

const { name, tagline } = site;
const upperTag = tagline.toUpperCase();
const cut = upperTag.includes(',') ? upperTag.indexOf(',') + 1 : Math.ceil(upperTag.length / 2);
const line1 = upperTag.slice(0, cut).trim();
const rest = upperTag.slice(cut).trim();
const words = rest.split(/\s+/);
const mid = Math.ceil(words.length / 2);
const line2 = words.slice(0, mid).join(' ');
const line3 = words.slice(mid).join(' ');

const maxW = 720;
const baseSize = 66;
const longest = Math.max(
  width(displayBold, line1, baseSize, 0.5),
  width(displayBold, line2, baseSize, 0.5),
  width(displayBold, line3, baseSize, 0.5),
  1,
);
const size = Math.min(baseSize, Math.floor((baseSize * maxW) / longest));

const courtTicks = Array.from({ length: 25 }, (_, i) => {
  const x = 68 + i * 44;
  const major = i % 4 === 0;
  const h = major ? 15 : 7;
  return `<line x1="${x}" y1="538" x2="${x}" y2="${538 - h}" stroke="${major ? '#141514' : '#4F524E'}" stroke-width="${major ? 2 : 1}"/>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F6F6F4"/>
  <!-- Outer painted court boundary -->
  <rect x="34" y="34" width="1132" height="562" fill="none" stroke="#141514" stroke-width="2.5"/>
  <!-- Right telemetry & apparatus column -->
  <rect x="826" y="34" width="340" height="504" fill="#EAEAE4"/>
  <line x1="826" y1="34" x2="826" y2="596" stroke="#141514" stroke-width="2.5"/>
  <line x1="34" y1="108" x2="1166" y2="108" stroke="#141514" stroke-width="2.5"/>
  <line x1="34" y1="538" x2="1166" y2="538" stroke="#141514" stroke-width="2.5"/>

  ${cornerTick(34, 34)}${cornerTick(1166, 34)}${cornerTick(34, 596)}${cornerTick(1166, 596)}
  ${cornerTick(826, 108)}${cornerTick(826, 538)}

  <!-- Top Court Masthead -->
  <rect x="68" y="56" width="32" height="32" fill="#F6F6F4" stroke="#141514" stroke-width="2"/>
  <line x1="73" y1="72" x2="95" y2="72" stroke="#141514" stroke-width="2.5"/>
  <rect x="76" y="62" width="4" height="20" fill="#141514"/>
  <rect x="82" y="65" width="3" height="14" fill="#C43D12"/>
  <rect x="88" y="62" width="4" height="20" fill="#141514"/>
  ${text(displayBold, name.toUpperCase(), 114, 83, 30, '#141514', 1.4)}
  ${text(mono, 'FLOOR SPEC // BAY A-D · TEMPO 3-1-1-0', 430, 78, 14, '#4F524E', 0.8)}
  <rect x="854" y="55" width="284" height="34" fill="#C43D12"/>
  ${text(mono, '1:10 STRENGTH · 1:8 REFORMER', 870, 77, 13.5, '#FFFFFF', 0.7)}

  <!-- Left Condensed Athletic Headline -->
  ${text(mono, '01 // BARBELL · REFORMER · THRESHOLD CONDITIONING', 68, 166, 14.5, '#C43D12', 1.2)}
  ${text(displayBold, line1, 68, 256, size, '#141514', 0.6)}
  ${text(displayBold, line2, 68, 256 + Math.round(size * 1.12), size, '#141514', 0.6)}
  ${text(displaySemi, line3, 68, 256 + Math.round(size * 2.24), size, '#C43D12', 0.6)}

  <!-- Tempo Cadence Court Line -->
  <line x1="68" y1="452" x2="782" y2="452" stroke="#141514" stroke-width="2"/>
  <rect x="68" y="438" width="232" height="28" fill="#141514"/>
  ${text(mono, 'ECCENTRIC 3 · 1 · 1 · 0', 82, 457, 13.5, '#FFFFFF', 0.8)}
  <rect x="312" y="438" width="176" height="28" fill="#1F5C3F"/>
  ${text(mono, 'ZONE-2 ERG DECK', 328, 457, 13.5, '#FFFFFF', 0.8)}
  ${text(mono, 'CALIBRATED PLATES · 8 REFORMER CARRIAGES · CONTRAST LAB', 68, 502, 15, '#4F524E', 0.9)}

  <!-- Right Calibrated Barbell & Reformer Plate Schematic -->
  ${text(mono, 'APPARATUS BAY // 01-04', 854, 148, 13.5, '#4F524E', 0.9)}
  <rect x="854" y="166" width="284" height="162" fill="#F6F6F4" stroke="#141514" stroke-width="2"/>
  <line x1="854" y1="202" x2="1138" y2="202" stroke="#CFCFC7" stroke-width="1"/>
  ${text(mono, 'CALIBRATED SLEEVE & SPRINGS', 870, 189, 12.5, '#141514', 0.6)}
  <!-- Barbell sleeve diagram -->
  <line x1="876" y1="264" x2="1116" y2="264" stroke="#141514" stroke-width="4"/>
  <rect x="904" y="220" width="14" height="88" fill="#141514"/>
  <rect x="922" y="228" width="12" height="72" fill="#C43D12"/>
  <rect x="938" y="236" width="10" height="56" fill="#1F5C3F"/>
  <rect x="952" y="244" width="8" height="40" fill="#4F524E"/>
  <!-- Reformer spring vectors -->
  <line x1="1002" y1="238" x2="1098" y2="238" stroke="#C43D12" stroke-width="2.5" stroke-dasharray="6 4"/>
  <line x1="1002" y1="255" x2="1098" y2="255" stroke="#C43D12" stroke-width="2.5" stroke-dasharray="6 4"/>
  <line x1="1002" y1="273" x2="1098" y2="273" stroke="#141514" stroke-width="2" stroke-dasharray="6 4"/>
  <line x1="1002" y1="290" x2="1098" y2="290" stroke="#1F5C3F" stroke-width="2" stroke-dasharray="6 4"/>
  <rect x="992" y="226" width="10" height="76" fill="#141514"/>
  <rect x="1098" y="226" width="10" height="76" fill="#141514"/>

  <!-- Tabular Readouts -->
  <line x1="854" y1="354" x2="1138" y2="354" stroke="#CFCFC7" stroke-width="1.5"/>
  ${text(mono, 'SMALL-GROUP ROSTER CAP', 854, 380, 13, '#4F524E', 0.8)}
  ${text(displayBold, '10 ATHLETES MAX', 854, 424, 36, '#141514', 0.6)}
  <line x1="854" y1="446" x2="1138" y2="446" stroke="#CFCFC7" stroke-width="1.5"/>
  ${text(mono, '7-DAY COACHED TIMETABLE', 854, 472, 13, '#4F524E', 0.8)}
  ${text(displayBold, '18 WEEKLY BLOCKS', 854, 516, 36, '#C43D12', 0.6)}

  <!-- Bottom Court Scale -->
  ${courtTicks}
  ${text(mono, 'PORTLAND TRAINING HOUSE // TIMETABLE & PASS CALCULATOR', 68, 574, 15, '#141514', 1)}
  ${text(mono, 'COURT 25M', 1048, 574, 15, '#4F524E', 1)}
</svg>`;

const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
