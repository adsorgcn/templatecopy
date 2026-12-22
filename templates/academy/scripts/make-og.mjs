// Generates public/og.png (1200x630 share plate) from an architectural polytechnic monograph SVG.
// Run after editing site.name or site.tagline in src/site.config.ts: npm run og
// All text is converted to SVG <path> outlines with opentype.js using static Fontsource WOFF files,
// so sharp renders identically across machines without relying on OS fonts.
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

const serifBold = load('@fontsource/crimson-pro/files/crimson-pro-latin-700-normal.woff');
const serifSemi = load('@fontsource/crimson-pro/files/crimson-pro-latin-600-normal.woff');
const mono = load('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const regMark = (cx, cy) =>
  `<line x1="${cx - 8}" y1="${cy}" x2="${cx + 8}" y2="${cy}" stroke="#14171A" stroke-width="1.5"/>` +
  `<line x1="${cx}" y1="${cy - 8}" x2="${cx}" y2="${cy + 8}" stroke="#14171A" stroke-width="1.5"/>`;

const { name, tagline } = site;
const words = tagline.split(/\s+/);
const third = Math.ceil(words.length / 3);
const line1 = words.slice(0, third).join(' ');
const line2 = words.slice(third, third * 2).join(' ');
const line3 = words.slice(third * 2).join(' ');

const maxW = 700;
const baseSize = 58;
const longest = Math.max(
  width(serifBold, line1, baseSize, 0.2),
  width(serifBold, line2, baseSize, 0.2),
  width(serifSemi, line3, baseSize, 0.2),
  1,
);
const size = Math.min(baseSize, Math.floor((baseSize * maxW) / longest));

const scaleTicks = Array.from({ length: 23 }, (_, i) => {
  const x = 68 + i * 48;
  const major = i % 4 === 0;
  const h = major ? 13 : 6;
  return `<line x1="${x}" y1="544" x2="${x}" y2="${544 - h}" stroke="${major ? '#14171A' : '#8A867A'}" stroke-width="${major ? 1.75 : 1}"/>`;
}).join('');

// Finite-element mesh nodes for right monograph plate
const meshNodes = [
  [884, 212],
  [962, 198],
  [1044, 216],
  [1110, 204],
  [898, 272],
  [980, 260],
  [1060, 278],
  [1114, 264],
  [882, 326],
  [968, 318],
  [1052, 330],
];
const meshEdges = [
  [0, 1], [1, 2], [2, 3],
  [4, 5], [5, 6], [6, 7],
  [8, 9], [9, 10],
  [0, 4], [1, 4], [1, 5], [2, 5], [2, 6], [3, 6], [3, 7],
  [4, 8], [5, 8], [5, 9], [6, 9], [6, 10], [7, 10],
];
const meshLinesSvg = meshEdges
  .map(([a, b], idx) => {
    const [x1, y1] = meshNodes[a];
    const [x2, y2] = meshNodes[b];
    const highlight = idx % 5 === 0;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${highlight ? '#8B1E2D' : '#1E3F66'}" stroke-width="${highlight ? 1.8 : 1.1}" opacity="${highlight ? '0.95' : '0.65'}"/>`;
  })
  .join('');
const meshDotsSvg = meshNodes
  .map(([cx, cy], idx) => `<circle cx="${cx}" cy="${cy}" r="${idx % 3 === 0 ? 4 : 3}" fill="${idx % 3 === 0 ? '#8B1E2D' : '#14171A'}"/>`)
  .join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F7F6F2"/>
  <!-- Archival Folio Frame -->
  <rect x="34" y="34" width="1132" height="562" fill="#FCFBF8" stroke="#14171A" stroke-width="2"/>
  <!-- Right Monograph Marginalia Column -->
  <rect x="822" y="34" width="344" height="510" fill="#EAE8DF"/>
  <line x1="822" y1="34" x2="822" y2="596" stroke="#14171A" stroke-width="2"/>
  <line x1="34" y1="108" x2="1166" y2="108" stroke="#14171A" stroke-width="2"/>
  <line x1="34" y1="544" x2="1166" y2="544" stroke="#14171A" stroke-width="2"/>

  ${regMark(34, 34)}${regMark(1166, 34)}${regMark(34, 596)}${regMark(1166, 596)}
  ${regMark(822, 108)}${regMark(822, 544)}

  <!-- Top Polytechnic Crest & Masthead -->
  <rect x="68" y="54" width="34" height="34" fill="#F7F6F2" stroke="#14171A" stroke-width="2"/>
  <rect x="75" y="61" width="4.5" height="20" fill="#14171A"/>
  <rect x="90.5" y="61" width="4.5" height="20" fill="#14171A"/>
  <rect x="79.5" y="69" width="11" height="4" fill="#8B1E2D"/>
  ${text(serifBold, name, 116, 82, 34, '#14171A', 0.3)}
  ${text(mono, 'FOLIO EDITION // COMPUTATION & SPATIAL SYSTEMS', 402, 77, 13, '#4B525A', 0.7)}
  <rect x="850" y="54" width="288" height="34" fill="#8B1E2D"/>
  ${text(mono, '180 / 120 ECTS · OPEN PRESS', 868, 76, 13.5, '#FFFFFF', 0.7)}

  <!-- Left Editorial Monograph Headline -->
  ${text(mono, 'PLATE I // POLYTECHNIC DEPARTMENT & DOCTORAL RESEARCH LABS', 68, 162, 13.5, '#8B1E2D', 1.1)}
  ${text(serifBold, line1, 68, 248, size, '#14171A', 0.1)}
  ${text(serifBold, line2, 68, 248 + Math.round(size * 1.15), size, '#14171A', 0.1)}
  ${text(serifSemi, line3, 68, 248 + Math.round(size * 2.3), size, '#8B1E2D', 0.1)}

  <!-- Bottom Left Academic Ledger Badges -->
  <line x1="68" y1="452" x2="782" y2="452" stroke="#D2CFC4" stroke-width="1.5"/>
  <rect x="68" y="468" width="224" height="30" fill="#14171A"/>
  ${text(mono, '1:6 STUDIO CRITIQUE', 84, 488, 13, '#FFFFFF', 0.8)}
  <rect x="304" y="468" width="236" height="30" fill="#1E3F66"/>
  ${text(mono, 'DOI 10.5555/HI.2026', 320, 488, 13, '#FFFFFF', 0.8)}
  <rect x="552" y="468" width="226" height="30" fill="#EAE8DF" stroke="#14171A" stroke-width="1.5"/>
  ${text(mono, 'UP TO 75% FELLOWSHIP', 568, 488, 12.5, '#14171A', 0.6)}

  <!-- Right Finite-Element Spatial Mesh Plate -->
  ${text(mono, 'FIG 1.4 // SPATIAL MESH LATTICE', 850, 146, 13, '#4B525A', 0.8)}
  <rect x="850" y="162" width="288" height="192" fill="#FCFBF8" stroke="#14171A" stroke-width="1.75"/>
  ${meshLinesSvg}
  ${meshDotsSvg}

  <!-- Right Academic Figures -->
  <line x1="850" y1="376" x2="1138" y2="376" stroke="#D2CFC4" stroke-width="1.5"/>
  ${text(mono, 'DEGREE & DOCTORAL TRACKS', 850, 402, 12.5, '#4B525A', 0.8)}
  ${text(serifBold, '5 ECTS Curricula', 850, 442, 36, '#14171A', 0.2)}
  <line x1="850" y1="460" x2="1138" y2="460" stroke="#D2CFC4" stroke-width="1.5"/>
  ${text(mono, 'OPEN TECHNICAL MONOGRAPHS', 850, 486, 12.5, '#4B525A', 0.8)}
  ${text(serifBold, 'CC BY 4.0 Archive', 850, 526, 36, '#8B1E2D', 0.2)}

  <!-- Footer Ruler -->
  ${scaleTicks}
  ${text(mono, 'HELVETIA INSTITUTE OF COMPUTATION & SPATIAL SYSTEMS // EST. 1974', 68, 577, 13.5, '#14171A', 0.9)}
  ${text(mono, 'QUADRANGLE A-B', 1018, 577, 13.5, '#4B525A', 0.9)}
</svg>`;

const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
