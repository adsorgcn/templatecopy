// Generates public/og.png (1200x630 share plate) styled as a stamped BaySeven Workshop Job Card.
// Run after editing site.name or site.tagline in src/site.config.ts: npm run og
// All text is converted to SVG <path> outlines with opentype.js using static @fontsource packages
// so sharp renders identically on headless build machines without relying on system fonts.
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

const displayBold = load('@fontsource/archivo/files/archivo-latin-700-normal.woff');
const displaySemi = load('@fontsource/archivo/files/archivo-latin-600-normal.woff');
const mono = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-600-normal.woff');
const monoMed = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const { name, tagline } = site;
const splitIdx = tagline.includes('.') ? tagline.indexOf('.') + 1 : Math.ceil(tagline.length / 2);
const line1 = tagline.slice(0, splitIdx).trim();
const raw2 = tagline.slice(splitIdx).trim();
const line2 = raw2 ? raw2 + (raw2.endsWith('.') ? '' : '.') : '';

// Wrap line1/line2 safely into 3 crisp lines if needed within 720px column
function wrapWords(str, maxPx, sz) {
  const words = str.split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cur && width(displayBold, cand, sz, -1.5) > maxPx) {
      lines.push(cur);
      cur = w;
    } else {
      cur = cand;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

const headlineSize = 52;
const headLines = [...wrapWords(line1, 710, headlineSize), ...(line2 ? wrapWords(line2, 710, headlineSize) : [])].slice(
  0,
  4,
);

const perfDots = Array.from({ length: 44 }, (_, i) => {
  const y = 122 + i * 9.3;
  return `<circle cx="818" cy="${y.toFixed(1)}" r="2" fill="#16181B"/>`;
}).join('');

const scaleTicks = Array.from({ length: 23 }, (_, i) => {
  const x = 68 + i * 48.5;
  const h = i % 5 === 0 ? 14 : 7;
  return `<line x1="${x.toFixed(1)}" y1="536" x2="${x.toFixed(1)}" y2="${536 - h}" stroke="#16181B" stroke-width="${i % 5 === 0 ? 1.75 : 1}"/>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#EBEBE6"/>
  <rect x="34" y="34" width="1132" height="562" fill="#F7F7F4" stroke="#16181B" stroke-width="2.5"/>

  <!-- Top Stamped Job-Card Ledger Bar -->
  <rect x="34" y="34" width="1132" height="78" fill="#FFFFFF" stroke="#16181B" stroke-width="2.5"/>
  <circle cx="380" cy="54" r="6" fill="#EBEBE6" stroke="#16181B" stroke-width="1.75"/>
  <circle cx="440" cy="54" r="6" fill="#EBEBE6" stroke="#16181B" stroke-width="1.75"/>

  <!-- Emblem Hex Socket -->
  <rect x="66" y="53" width="40" height="40" fill="#F5C518" stroke="#16181B" stroke-width="2"/>
  <polygon points="86,60 97,66.5 97,79.5 86,86 75,79.5 75,66.5" fill="#1D3B8B" stroke="#16181B" stroke-width="1.75"/>
  <circle cx="86" cy="73" r="4" fill="#FFFFFF"/>
  ${text(displayBold, name.toUpperCase(), 120, 82, 28, '#16181B', 1)}
  ${text(monoMed, 'JOB CARD NO. JC-2027-007 // ISO 6789', 474, 79, 14, '#4C525C', 0.8)}

  <!-- Safety Yellow Bay Stamp (Dark Graphite Ink on #F5C518) -->
  <rect x="850" y="55" width="286" height="36" fill="#F5C518" stroke="#16181B" stroke-width="2"/>
  ${text(mono, 'BAY 01-07 · $0 HIDDEN FEES', 868, 78, 14, '#16181B', 0.8)}

  <!-- Right Itemized Job-Card Stub -->
  <rect x="818" y="112" width="348" height="424" fill="#FFFFFF"/>
  ${perfDots}
  <line x1="34" y1="536" x2="1166" y2="536" stroke="#16181B" stroke-width="2.5"/>

  <!-- Left Headline Block -->
  <rect x="68" y="148" width="140" height="26" fill="#1D3B8B"/>
  ${text(mono, 'HV 800V + MECH', 80, 166, 12.5, '#FFFFFF', 0.8)}
  ${text(monoMed, 'CALIBRATED TORQUE · LASER GEOMETRY · FLAT-RATE LEDGER', 222, 166, 13.5, '#4C525C', 0.8)}

  ${headLines
    .map((ln, idx) =>
      text(
        idx < 2 ? displayBold : displaySemi,
        ln,
        68,
        242 + idx * 60,
        headlineSize,
        idx >= 2 ? '#1D3B8B' : '#16181B',
        -1.4,
      ),
    )
    .join('\n  ')}

  <!-- Torque Specification Dimension Leader -->
  <line x1="68" y1="454" x2="770" y2="454" stroke="#1D3B8B" stroke-width="1.75"/>
  <line x1="68" y1="445" x2="68" y2="463" stroke="#1D3B8B" stroke-width="1.75"/>
  <line x1="770" y1="445" x2="770" y2="463" stroke="#1D3B8B" stroke-width="1.75"/>
  <rect x="292" y="439" width="256" height="30" fill="#F7F7F4"/>
  ${text(mono, 'LUG TORQUE 140 Nm +- 1%', 308, 459, 14, '#1D3B8B', 0.8)}
  ${text(monoMed, 'EV ISOLATION · LOGBOOK SERVICE · 4-WHEEL ALIGNMENT · FLEET SLA', 68, 502, 14.5, '#4C525C', 0.8)}

  <!-- Right Stub Itemized Readouts -->
  ${text(mono, 'STAMPED ESTIMATE STUB', 846, 152, 13.5, '#4C525C', 0.8)}
  <rect x="846" y="170" width="292" height="114" fill="#F7F7F4" stroke="#16181B" stroke-width="1.75"/>
  ${text(monoMed, 'FLAT-RATE LABOUR', 862, 198, 12.5, '#4C525C', 0.6)}
  ${text(mono, '1.8 HRS x $115/HR', 862, 222, 16, '#16181B', 0.4)}
  <line x1="862" y1="238" x2="1122" y2="238" stroke="#CFCFD4" stroke-width="1"/>
  ${text(monoMed, 'SHOP SUPPLY SURCHARGE', 862, 264, 12.5, '#4C525C', 0.6)}
  <rect x="1054" y="247" width="68" height="24" fill="#F5C518" stroke="#16181B" stroke-width="1.25"/>
  ${text(mono, '$0.00', 1065, 264, 13, '#16181B', 0.4)}

  ${text(monoMed, 'LASER ALIGNMENT TOLERANCE', 846, 326, 12.5, '#4C525C', 0.7)}
  ${text(displayBold, '0.01 deg', 846, 368, 38, '#1D3B8B', -0.8)}
  <line x1="846" y1="388" x2="1138" y2="388" stroke="#CFCFD4" stroke-width="1"/>

  ${text(monoMed, 'ESTIMATED BAY TURNAROUND', 846, 418, 12.5, '#4C525C', 0.7)}
  ${text(displayBold, 'Same-Day 16:30', 846, 458, 32, '#16181B', -0.6)}
  <rect x="846" y="478" width="292" height="34" fill="#1D3B8B"/>
  ${text(mono, 'WRITTEN PARTS & TORQUE WARRANTY', 860, 500, 12.5, '#FFFFFF', 0.6)}

  <!-- Bottom Calibrated Scale -->
  ${scaleTicks}
  ${text(mono, 'SEVEN CALIBRATED BAYS // WRITTEN AUTHORISATION BEFORE WORK', 68, 573, 15, '#16181B', 0.9)}
  ${text(monoMed, 'REV 2027.1', 1036, 573, 15, '#4C525C', 0.9)}
</svg>`;

const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
