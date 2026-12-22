// Generates public/og.png (1200x630 share plate) from a Maritime Dusk Brass Instrument Panel SVG.
// Run after editing site.name or site.tagline in src/site.config.ts: npm run og
// All text is converted to SVG <path> outlines with opentype.js using static Fontsource WOFF files.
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

const displayBold = load('@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-700-normal.woff');
const displaySemi = load('@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-600-normal.woff');
const mono = load('@fontsource/fira-code/files/fira-code-latin-500-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const cornerBracket = (x, y, dx, dy) =>
  `<path d="M${x} ${y + dy * 14}V${y}H${x + dx * 14}" fill="none" stroke="#F2B84B" stroke-width="2.5"/>`;

const { name, tagline, studio } = site;
const words = tagline.trim().split(/\s+/);
const third = Math.ceil(words.length / 3);
const line1 = words.slice(0, third).join(' ');
const line2 = words.slice(third, third * 2).join(' ');
const line3 = words.slice(third * 2).join(' ');

const maxW = 700;
const baseSize = 54;
const longest = Math.max(
  width(displayBold, line1, baseSize, 0.3),
  width(displayBold, line2, baseSize, 0.3),
  width(displaySemi, line3, baseSize, 0.3),
  1,
);
const size = Math.min(baseSize, Math.floor((baseSize * maxW) / longest));

const tideTicks = Array.from({ length: 19 }, (_, i) => {
  const y = 148 + i * 20;
  const major = i % 3 === 0;
  return `<line x1="1126" y1="${y}" x2="${major ? 1146 : 1136}" y2="${y}" stroke="${major ? '#F2B84B' : '#9DB2C4'}" stroke-width="${major ? 2 : 1.2}"/>`;
}).join('');

const gridLines = Array.from({ length: 14 }, (_, i) => {
  const x = 60 + i * 56;
  return `<line x1="${x}" y1="108" x2="${x}" y2="536" stroke="#2B4257" stroke-opacity="0.26" stroke-width="1"/>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0C141B"/>
  ${gridLines}

  <!-- Outer Brass Instrument Frame -->
  <rect x="32" y="32" width="1136" height="566" fill="none" stroke="#2B4257" stroke-width="2"/>
  <rect x="814" y="108" width="354" height="428" fill="#13202B"/>
  <line x1="814" y1="32" x2="814" y2="598" stroke="#2B4257" stroke-width="2"/>
  <line x1="32" y1="108" x2="1168" y2="108" stroke="#2B4257" stroke-width="2"/>
  <line x1="32" y1="536" x2="1168" y2="536" stroke="#2B4257" stroke-width="2"/>

  ${cornerBracket(32, 32, 1, 1)}
  ${cornerBracket(1168, 32, -1, 1)}
  ${cornerBracket(32, 598, 1, -1)}
  ${cornerBracket(1168, 598, -1, -1)}

  <!-- Top Telemetry Header -->
  <circle cx="80" cy="70" r="18" fill="#13202B" stroke="#F2B84B" stroke-width="2.2"/>
  <path d="M80 70V59M80 70l7 4" stroke="#F4EDD9" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="80" cy="70" r="3" fill="#F2B84B"/>
  ${text(displayBold, name.toUpperCase(), 112, 80, 27, '#F4EDD9', 1.2)}
  ${text(mono, 'STATION NO. 4 // ESTUARY LOCK CHRONICLE', 456, 75, 13, '#9DB2C4', 0.6)}

  <!-- High-contrast Lantern Gold pill with strictly dark #0C141B ink -->
  <rect x="842" y="52" width="298" height="36" rx="3" fill="#F2B84B"/>
  ${text(mono, 'DRM-FREE · DESKTOP & LINUX DECK', 858, 75, 13, '#0C141B', 0.4)}

  <!-- Left Narrative Showcase -->
  ${text(mono, '01 // TIDAL MYSTERY BY ' + studio.shortName.toUpperCase(), 68, 164, 14, '#F2B84B', 1.1)}
  ${text(displayBold, line1, 68, 246, size, '#F4EDD9', 0.3)}
  ${text(displayBold, line2, 68, 246 + Math.round(size * 1.18), size, '#F4EDD9', 0.3)}
  ${text(displaySemi, line3, 68, 246 + Math.round(size * 2.36), size, '#F2B84B', 0.3)}

  <!-- Tide Shift Badges -->
  <rect x="68" y="440" width="256" height="36" rx="3" fill="#1B2C3B" stroke="#2B4257" stroke-width="1.5"/>
  ${text(mono, 'LOW TIDE // 1.1M DAY SHIFT', 84, 463, 13, '#F4EDD9', 0.5)}
  <rect x="338" y="440" width="292" height="36" rx="3" fill="#1B2C3B" stroke="#38BDF8" stroke-width="1.5"/>
  ${text(mono, 'SPRING TIDE // 5.8M LANTERN', 354, 463, 13, '#38BDF8', 0.5)}
  ${text(mono, 'HAND-DRAWN DIORAMAS · BRANCHING ALIBI CLOCKS · COLLECTOR BOX', 68, 506, 13.5, '#9DB2C4', 0.6)}

  <!-- Right Lock Gate No. 4 Cross-Section Diorama -->
  ${text(mono, 'DIORAMA // LOCK GATE NO. 4', 842, 144, 13, '#9DB2C4', 0.8)}
  <rect x="842" y="162" width="272" height="236" fill="#0C141B" stroke="#2B4257" stroke-width="1.8"/>
  <!-- Stone lock walls & wheelhouse -->
  <rect x="858" y="218" width="54" height="164" fill="#1B2C3B" stroke="#2B4257" stroke-width="1.5"/>
  <rect x="1044" y="204" width="54" height="178" fill="#1B2C3B" stroke="#2B4257" stroke-width="1.5"/>
  <polygon points="1038,204 1071,176 1104,204" fill="#13202B" stroke="#F2B84B" stroke-width="1.5"/>
  <!-- Illuminated brass lantern windows -->
  <rect x="874" y="236" width="10" height="16" fill="#F2B84B"/>
  <rect x="890" y="236" width="10" height="16" fill="#F2B84B"/>
  <rect x="1060" y="222" width="10" height="18" fill="#F2B84B"/>
  <rect x="1076" y="222" width="10" height="18" fill="#F2B84B"/>
  <!-- Clockwork escapement wheel inside chamber -->
  <circle cx="978" cy="244" r="34" fill="none" stroke="#F2B84B" stroke-width="2"/>
  <circle cx="978" cy="244" r="22" fill="none" stroke="#2B4257" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="978" y1="210" x2="978" y2="278" stroke="#F2B84B" stroke-width="1.5"/>
  <line x1="944" y1="244" x2="1012" y2="244" stroke="#F2B84B" stroke-width="1.5"/>
  <!-- Spring-tide water level at 5.8m & low-tide 1.1m datum line -->
  <rect x="912" y="298" width="132" height="84" fill="#38BDF8" fill-opacity="0.24"/>
  <path d="M912 298c11-5 22-5 33 0s22 5 33 0 22-5 33 0 22 5 33 0" fill="none" stroke="#38BDF8" stroke-width="2.4"/>
  <line x1="912" y1="356" x2="1044" y2="356" stroke="#F2B84B" stroke-width="1.5" stroke-dasharray="5 4"/>

  ${tideTicks}

  <!-- Bottom Right Readouts -->
  ${text(mono, 'TIDAL RANGE DELTA', 842, 430, 12.5, '#9DB2C4', 0.7)}
  ${text(displayBold, '1.1M TO 5.8M', 842, 468, 32, '#38BDF8', 0.5)}
  ${text(mono, '3 ACTS · 6 WATCH SHIFTS · ZERO DRM', 842, 504, 12.5, '#F4EDD9', 0.5)}

  <!-- Bottom Footer Strip -->
  ${text(mono, studio.legalName.toUpperCase() + ' // WORLD FIELD-GUIDE & PRESS KIT', 68, 573, 14, '#9DB2C4', 0.8)}
  ${text(mono, 'BUILD 0.9.4', 1038, 573, 14, '#F2B84B', 0.8)}
</svg>`;

const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
