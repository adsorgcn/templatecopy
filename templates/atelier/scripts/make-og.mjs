// Generates public/og.png (1200x630 share plate) from an architectural redline SVG.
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

const displayBold = load('@fontsource/space-grotesk/files/space-grotesk-latin-600-normal.woff');
const displayMed = load('@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff');
const mono = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const cross = (cx, cy) =>
  `<line x1="${cx - 8}" y1="${cy}" x2="${cx + 8}" y2="${cy}" stroke="#151514" stroke-width="1.5"/>` +
  `<line x1="${cx}" y1="${cy - 8}" x2="${cx}" y2="${cy + 8}" stroke="#151514" stroke-width="1.5"/>`;

const { name, tagline } = site;
const cut = tagline.includes(',') ? tagline.indexOf(',') + 1 : Math.ceil(tagline.length / 2);
const line1 = tagline.slice(0, cut).trim();
const line2 = tagline.slice(cut).trim() + (tagline.slice(cut).trim().endsWith('.') ? '' : '.');

const maxW = 740;
const baseSize = 72;
const size = Math.min(
  baseSize,
  Math.floor((baseSize * maxW) / Math.max(width(displayBold, line1, baseSize, -2), width(displayBold, line2, baseSize, -2), 1)),
);
const track = (-2 * size) / baseSize;

const ticks = Array.from({ length: 21 }, (_, i) => {
  const x = 72 + i * 52.8;
  const h = i % 5 === 0 ? 14 : 7;
  return `<line x1="${x.toFixed(1)}" y1="532" x2="${x.toFixed(1)}" y2="${532 - h}" stroke="#151514" stroke-width="${i % 5 === 0 ? 1.5 : 1}"/>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F4F1EA"/>
  <rect x="36" y="36" width="1128" height="558" fill="none" stroke="#151514" stroke-width="2"/>
  <rect x="836" y="36" width="328" height="496" fill="#EAE5DA"/>
  <line x1="836" y1="36" x2="836" y2="594" stroke="#151514" stroke-width="2"/>
  <line x1="36" y1="112" x2="1164" y2="112" stroke="#151514" stroke-width="2"/>
  <line x1="36" y1="532" x2="1164" y2="532" stroke="#151514" stroke-width="2"/>

  ${cross(36, 36)}${cross(1164, 36)}${cross(36, 594)}${cross(1164, 594)}
  ${cross(836, 112)}${cross(836, 532)}

  <!-- Top Title Block -->
  <rect x="72" y="59" width="28" height="28" fill="none" stroke="#151514" stroke-width="2"/>
  <line x1="86" y1="62" x2="86" y2="79" stroke="#151514" stroke-width="2"/>
  <polygon points="86,84 82,77 90,77" fill="#B83018"/>
  ${text(displayBold, name.toUpperCase(), 114, 83, 26, '#151514', 1.2)}
  ${text(mono, 'DWG NO. PL-01 // REV 04', 520, 80, 15, '#57544D', 1)}
  <rect x="864" y="58" width="272" height="32" fill="#D8F537"/>
  ${text(mono, 'FIXED SCOPE · ZERO HOURLY', 878, 80, 14, '#151514', 0.8)}

  <!-- Left Editorial Headline -->
  ${text(mono, '01 // ARCHITECTURAL PRODUCT & CONVERSION STUDIO', 72, 174, 15, '#B83018', 1.4)}
  ${text(displayBold, line1, 72, 274, size, '#151514', track)}
  ${text(displayMed, line2, 72, 274 + Math.round(size * 1.15), size, '#B83018', track)}

  <!-- Redline Dimension Leader -->
  <line x1="72" y1="436" x2="776" y2="436" stroke="#B83018" stroke-width="1.5"/>
  <line x1="72" y1="428" x2="72" y2="444" stroke="#B83018" stroke-width="1.5"/>
  <line x1="776" y1="428" x2="776" y2="444" stroke="#B83018" stroke-width="1.5"/>
  <rect x="330" y="422" width="188" height="28" fill="#F4F1EA"/>
  ${text(mono, 'TOLERANCE ± 0.02s', 344, 441, 14, '#B83018', 0.8)}
  ${text(mono, 'BRAND SYSTEMS · WEB ARCHITECTURE · PRODUCT UI SPRINTS', 72, 488, 16, '#57544D', 1.1)}

  <!-- Right Schematic Plate -->
  ${text(mono, 'REDLINE PROOF // 04', 864, 154, 14, '#57544D', 1)}
  <rect x="864" y="176" width="272" height="148" fill="#F4F1EA" stroke="#151514" stroke-width="1.5"/>
  <line x1="864" y1="214" x2="1136" y2="214" stroke="#D5CFC2" stroke-width="1"/>
  <rect x="880" y="232" width="108" height="72" fill="none" stroke="#B83018" stroke-width="1.5" stroke-dasharray="4 3"/>
  <rect x="1004" y="232" width="116" height="72" fill="#151514"/>
  <line x1="988" y1="268" x2="1004" y2="268" stroke="#B83018" stroke-width="2"/>
  ${text(mono, 'BEFORE', 892, 272, 13, '#B83018', 0.8)}
  ${text(mono, 'SHIPPED', 1025, 272, 13, '#D8F537', 0.8)}
  ${text(mono, 'SPEC DELTA', 880, 199, 13, '#151514', 0.8)}

  <!-- Measured Deltas in Schematic Column -->
  <line x1="864" y1="356" x2="1136" y2="356" stroke="#D5CFC2" stroke-width="1"/>
  ${text(mono, 'CHECKOUT COMPLETION', 864, 382, 13, '#57544D', 0.8)}
  ${text(displayBold, '+38.4%', 864, 424, 38, '#151514', -1)}
  <line x1="864" y1="444" x2="1136" y2="444" stroke="#D5CFC2" stroke-width="1"/>
  ${text(mono, 'LCP P75 LATENCY', 864, 470, 13, '#57544D', 0.8)}
  ${text(displayBold, '3.4s -> 0.8s', 864, 510, 32, '#B83018', -0.8)}

  <!-- Bottom Caliper Scale -->
  ${ticks}
  ${text(mono, 'ZURICH · MONTREAL // VERIFIED OUTCOME LEDGER', 72, 570, 16, '#151514', 1.2)}
  ${text(mono, 'SCALE 1:1', 1042, 570, 16, '#57544D', 1.2)}
</svg>`;

const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
