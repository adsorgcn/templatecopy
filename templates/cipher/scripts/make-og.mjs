// Builds public/og.png (1200x630 share image) using outline paths and 1-bit Bayer dither geometry.
// Run after editing name or tagline in src/site.config.ts:  npm run og
import { readFileSync, writeFileSync } from 'node:fs';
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

const soraBold = load('@fontsource/sora/files/sora-latin-600-normal.woff');
const soraMed = load('@fontsource/sora/files/sora-latin-500-normal.woff');
const mono = load('@fontsource/fira-code/files/fira-code-latin-500-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const { name, tagline, protocolVersion, proofSize, verifyTime } = site;

// Split tagline onto two balanced lines — Buio two-tone style (white line 1, cool ash line 2)
const words = tagline.split(/\s+/);
let line1 = '';
let line2 = '';
for (const w of words) {
  if (!line2 && (line1 + ' ' + w).trim().length <= Math.ceil(tagline.length * 0.54)) {
    line1 = (line1 + ' ' + w).trim();
  } else {
    line2 = (line2 + ' ' + w).trim();
  }
}
if (line2 && !/[.!?]$/.test(line2)) line2 += '.';

const maxW = 720;
const baseSize = 54;
const measured = Math.max(
  width(soraBold, line1, baseSize, -1.6),
  width(soraBold, line2, baseSize, -1.6),
  1,
);
const size = Math.min(baseSize, Math.floor((baseSize * maxW) / measured));
const track = (-1.6 * size) / baseSize;

// Deterministic 4x4 ordered 1-bit Bayer dither sphere plate on the right side
const BAYER4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

const cols = 64;
const rows = 64;
const cell = 5;
const ox = 818;
const oy = 136;
let whiteRuns = '';
let iceRuns = '';

for (let y = 0; y < rows; y++) {
  let wStart = -1;
  let iStart = -1;
  for (let x = 0; x <= cols; x++) {
    let isWhite = false;
    let isIce = false;
    if (x < cols) {
      const nx = (x - cols / 2 + 0.5) / (cols * 0.41);
      const ny = (y - rows / 2 + 0.5) / (rows * 0.41);
      const r2 = nx * nx + ny * ny;
      const threshold = (BAYER4[y & 3][x & 3] + 0.5) / 16;

      // Axial proof ring
      const ringDist = Math.abs(Math.hypot(nx * 0.82, ny * 1.9 + 0.12) - 1.12);
      if (ringDist < 0.11 && (ny > -0.1 || r2 > 1.0)) {
        const ringLum = (1 - ringDist / 0.11) * 0.92;
        if (ringLum > threshold) isIce = true;
      }

      if (!isIce && r2 <= 1.0) {
        const nz = Math.sqrt(Math.max(0, 1 - r2));
        const light = Math.max(0, nx * -0.48 + ny * -0.52 + nz * 0.71);
        const rim = Math.pow(1 - nz, 2.4) * 0.42;
        const lum = Math.min(1, light * 0.95 + rim * 0.35);
        if (lum > threshold) {
          if (nz < 0.36 && nx > 0.2) isIce = true;
          else isWhite = true;
        }
      }
    }

    if (isWhite && wStart < 0) wStart = x;
    if (!isWhite && wStart >= 0) {
      whiteRuns += `M${ox + wStart * cell} ${oy + y * cell}h${(x - wStart) * cell}v${cell - 1}h-${(x - wStart) * cell}Z`;
      wStart = -1;
    }

    if (isIce && iStart < 0) iStart = x;
    if (!isIce && iStart >= 0) {
      iceRuns += `M${ox + iStart * cell} ${oy + y * cell}h${(x - iStart) * cell}v${cell - 1}h-${(x - iStart) * cell}Z`;
      iStart = -1;
    }
  }
}

const fiducial = (cx, cy, color = '#F5F7FA') =>
  `<g stroke="${color}" stroke-width="1.5"><line x1="${cx - 6}" y1="${cy}" x2="${cx + 6}" y2="${cy}"/><line x1="${cx}" y1="${cy - 6}" x2="${cx}" y2="${cy + 6}"/></g>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#08090B"/>

  <!-- Outer hairline proof frame -->
  <rect x="40" y="40" width="1120" height="550" fill="none" stroke="#272D37" stroke-width="1"/>
  <line x1="40" y1="96" x2="1160" y2="96" stroke="#272D37" stroke-width="1"/>
  <line x1="790" y1="96" x2="790" y2="484" stroke="#272D37" stroke-width="1"/>
  <line x1="40" y1="484" x2="1160" y2="484" stroke="#272D37" stroke-width="1"/>
  ${fiducial(40, 40, '#F5F7FA')}
  ${fiducial(1160, 40, '#272D37')}
  ${fiducial(40, 590, '#272D37')}
  ${fiducial(1160, 590, '#5EEAD4')}

  <!-- Top telemetry header -->
  <rect x="64" y="61" width="12" height="12" fill="#5EEAD4"/>
  ${text(mono, `${name.toUpperCase()} PROTOCOL // v${protocolVersion} · ZERO-KNOWLEDGE STATE RECEIPTS`, 90, 73, 14, '#939CA9', 0.8)}
  ${text(mono, `[${proofSize.toUpperCase()} · ${verifyTime.toUpperCase()} VERIFY]`, 918, 73, 14, '#5EEAD4', 0.6)}

  <!-- Brand pixel seal & name -->
  <g transform="translate(72 132)" shape-rendering="crispEdges">
    <rect width="36" height="36" fill="#111418" stroke="#272D37"/>
    <path fill="#F5F7FA" d="M8 8h13v3H8zM8 11h3v13H8zM11 24h13v3H11zM24 11h3v13h-3z"/>
    <path fill="#5EEAD4" d="M24 7h4v4h-4zM21 11h3v3h-3zM18 14h3v3h-3zM15 17h3v3h-3zM11 21h4v3h-4zM7 24h4v4H7z"/>
  </g>
  ${text(soraMed, name, 124, 160, 28, '#F5F7FA', -0.6)}

  <!-- Two-tone Buio display headline (Line 1 Stark White, Line 2 Cool Ash) -->
  ${text(soraBold, line1, 72, 260, size, '#F5F7FA', track)}
  ${text(soraBold, line2, 72, 260 + Math.round(size * 1.18), size, '#939CA9', track)}

  <!-- Sub-readout -->
  ${text(mono, '01 / DETERMINISTIC SHA-256 & PLONKISH COMMITMENTS   02 / ZERO MIDDLEMEN', 72, 434, 13, '#848E9C', 0.6)}

  <!-- 1-Bit Bayer Dither Sphere Plate -->
  <g shape-rendering="crispEdges">
    <path d="${whiteRuns}" fill="#F5F7FA"/>
    <path d="${iceRuns}" fill="#5EEAD4"/>
  </g>
  ${text(mono, 'FIG.01 // 1-BIT BAYER WITNESS PLATE', 832, 470, 12, '#848E9C', 0.7)}

  <!-- Bottom sealed commitment receipt strip -->
  <rect x="41" y="485" width="1118" height="104" fill="#111418"/>
  ${text(mono, 'STATE_ROOT  0x8f3a91c4e7b204d9a61f38c05b2e77d194c8a0f3126e9b45d8c17a30f6e24b91', 72, 526, 15, '#F5F7FA', 0.3)}
  ${text(mono, 'RECEIPT 11.8 KB (CONSTANT O(1))  ·  BATCH 1,024 OPS -> $0.0007 / OP (98.3% L1 SAVINGS)', 72, 560, 14, '#5EEAD4', 0.5)}
</svg>`;

writeFileSync(join(root, 'scripts/og.svg'), svg);
const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
