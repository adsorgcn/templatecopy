// Generates public/og.png (1200x630 share card) using outline paths only
// from @fontsource/manrope and @fontsource/jetbrains-mono via opentype.js + sharp.
// Re-run after editing name or tagline in src/site.config.ts:  npm run og
import { readFileSync } from 'node:fs';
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

const sansSemi = loadFont('@fontsource/manrope/files/manrope-latin-600-normal.woff');
const sansMed = loadFont('@fontsource/manrope/files/manrope-latin-500-normal.woff');
const monoMed = loadFont('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff');

const pathText = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const measure = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

function wrapWords(font, str, size, maxWidth, spacingPx = 0) {
  const words = str.split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (cur && measure(font, next, size, spacingPx) > maxWidth) {
      lines.push(cur);
      cur = w;
    } else {
      cur = next;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

const taglineLines = wrapWords(sansSemi, site.tagline, 54, 660, -1.2).slice(0, 3);

// Draw 3 miniature departure rows on the right side (x=760..1128)
const sampleRows = [
  { code: 'DS-101', disc: '#5EB8FF', band: '$185k-$215k', barX: 112, barW: 94, overlapStart: 4, overlapLen: 6 },
  { code: 'DS-102', disc: '#F08C6C', band: '$170k-$200k', barX: 90, barW: 90, overlapStart: 2, overlapLen: 6 },
  { code: 'DS-103', disc: '#7CE0A3', band: '$155k-$185k', barX: 68, barW: 88, overlapStart: 5, overlapLen: 5 },
];

const rowsSvg = sampleRows
  .map((row, idx) => {
    const y = 148 + idx * 124;
    const cells = Array.from({ length: 16 }, (_, h) => {
      const cx = 784 + h * 20;
      const isOverlap = h >= row.overlapStart && h < row.overlapStart + row.overlapLen;
      const isTeam = h >= row.overlapStart - 1 && h < row.overlapStart + row.overlapLen + 2;
      const fill = isOverlap ? '#F0B44C' : isTeam ? '#3F4D61' : '#1E242C';
      return `<rect x="${cx}" y="${y + 68}" width="17" height="10" fill="${fill}"/>`;
    }).join('');

    return `
      <rect x="760" y="${y}" width="368" height="104" fill="#161A20"/>
      <line x1="760" y1="${y}" x2="1128" y2="${y}" stroke="#28303B" stroke-width="1"/>
      <rect x="784" y="${y + 22}" width="10" height="10" fill="${row.disc}"/>
      ${pathText(monoMed, row.code, 804, y + 32, 15, '#99A2B0', 0.8)}
      ${pathText(monoMed, row.band, 992, y + 32, 16, '#F1F3F6', 0)}
      <rect x="784" y="${y + 46}" width="317" height="8" fill="#1E242C"/>
      <rect x="${784 + row.barX}" y="${y + 46}" width="${row.barW}" height="8" fill="#F0B44C"/>
      <rect x="888" y="${y + 42}" width="2" height="16" fill="#F1F3F6"/>
      ${cells}
    `;
  })
  .join('');

const headlineSvg = taglineLines
  .map((line, i) => pathText(sansSemi, line, 72, 258 + i * 68, 54, i === taglineLines.length - 1 ? '#F0B44C' : '#F1F3F6', -1.2))
  .join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="topGlow" cx="0.35" cy="0" r="0.75">
      <stop offset="0" stop-color="#F0B44C" stop-opacity="0.14"/>
      <stop offset="1" stop-color="#0D1014" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0D1014"/>
  <rect width="1200" height="630" fill="url(#topGlow)"/>
  <line x1="72" y1="112" x2="1128" y2="112" stroke="#28303B" stroke-width="1"/>
  <line x1="72" y1="534" x2="1128" y2="534" stroke="#28303B" stroke-width="1"/>

  <g transform="translate(72, 58)">
    <rect x="0" y="2" width="24" height="4" fill="#28303B"/>
    <rect x="4" y="2" width="11" height="4" fill="#F0B44C"/>
    <rect x="0" y="10" width="24" height="4" fill="#28303B"/>
    <rect x="7" y="10" width="13" height="4" fill="#F0B44C"/>
    <rect x="0" y="18" width="24" height="4" fill="#28303B"/>
    <rect x="2" y="18" width="10" height="4" fill="#F1F3F6"/>
    <rect x="11" y="0" width="2" height="24" fill="#F0B44C"/>
  </g>
  ${pathText(sansSemi, site.name, 110, 78, 28, '#F1F3F6', -0.5)}
  ${pathText(monoMed, 'VERIFIED PAY BANDS  /  UTC OVERLAP TELEMETRY', 710, 76, 14, '#99A2B0', 1.2)}

  ${pathText(monoMed, 'DEPARTURE BOARD  ·  REMOTE & HYBRID ROLES', 72, 178, 15, '#F0B44C', 1.6)}
  ${headlineSvg}
  ${pathText(sansMed, 'Engineering  ·  Design  ·  Product  ·  Data', 72, 488, 22, '#99A2B0', -0.2)}

  ${rowsSvg}

  <rect x="72" y="566" width="8" height="8" fill="#5EB8FF"/>
  <rect x="90" y="566" width="8" height="8" fill="#F08C6C"/>
  <rect x="108" y="566" width="8" height="8" fill="#7CE0A3"/>
  <rect x="126" y="566" width="8" height="8" fill="#D99BFF"/>
  ${pathText(monoMed, 'EVERY LISTING VERIFIED FOR BASE SALARY RANGE & DAILY OVERLAP WINDOW', 152, 575, 14, '#99A2B0', 1.1)}
</svg>`;

const outPath = join(root, 'public', 'og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(outPath);
console.log('wrote', outPath);
