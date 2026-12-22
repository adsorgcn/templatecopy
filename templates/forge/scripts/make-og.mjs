// Generates public/og.png (1200x630 share plate) from an orthographic industrial title-block SVG.
// Run after editing site.name or site.tagline in src/site.config.ts: npm run og
// All text is converted to SVG <path> outlines with opentype.js using static Fontsource WOFF
// packages (@fontsource/space-grotesk + @fontsource/ibm-plex-mono), rendering identically headless.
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
const monoMed = load('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff');
const monoBold = load('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const datumTick = (cx, cy) =>
  `<line x1="${cx - 8}" y1="${cy}" x2="${cx + 8}" y2="${cy}" stroke="#11161F" stroke-width="1.5"/>` +
  `<line x1="${cx}" y1="${cy - 8}" x2="${cx}" y2="${cy + 8}" stroke="#11161F" stroke-width="1.5"/>`;

const { name, tagline } = site;
const cut = tagline.includes(',') ? tagline.indexOf(',') + 1 : Math.ceil(tagline.length * 0.58);
const raw1 = tagline.slice(0, cut).trim();
const raw2 = tagline.slice(cut).trim();
const line1 = raw1;
const line2 = raw2 + (raw2.endsWith('.') ? '' : '.');

const maxW = 736;
const baseSize = 62;
const size = Math.min(
  baseSize,
  Math.floor(
    (baseSize * maxW) /
      Math.max(width(displayBold, line1, baseSize, -1.8), width(displayBold, line2, baseSize, -1.8), 1),
  ),
);
const track = (-1.8 * size) / baseSize;

const ticks = Array.from({ length: 21 }, (_, i) => {
  const x = 68 + i * 53;
  const h = i % 5 === 0 ? 13 : 6;
  return `<line x1="${x.toFixed(1)}" y1="534" x2="${x.toFixed(1)}" y2="${534 - h}" stroke="#11161F" stroke-width="${i % 5 === 0 ? 1.5 : 1}"/>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F2F4F7"/>
  <rect x="34" y="34" width="1132" height="562" fill="#FAFBFD" stroke="#11161F" stroke-width="2"/>
  <rect x="832" y="34" width="334" height="500" fill="#E5E9F0"/>
  <line x1="832" y1="34" x2="832" y2="596" stroke="#11161F" stroke-width="2"/>
  <line x1="34" y1="112" x2="1166" y2="112" stroke="#11161F" stroke-width="2"/>
  <line x1="34" y1="534" x2="1166" y2="534" stroke="#11161F" stroke-width="2"/>

  ${datumTick(34, 34)}${datumTick(1166, 34)}${datumTick(34, 596)}${datumTick(1166, 596)}
  ${datumTick(832, 112)}${datumTick(832, 534)}

  <!-- Top Factory Title Block -->
  <rect x="68" y="58" width="30" height="30" fill="#FAFBFD" stroke="#11161F" stroke-width="2"/>
  <circle cx="83" cy="73" r="9" fill="none" stroke="#11161F" stroke-width="1.8"/>
  <circle cx="83" cy="73" r="3.8" fill="#1445C0"/>
  <rect x="91" y="60" width="5" height="5" fill="#9A4A17"/>
  ${text(displayBold, name.toUpperCase(), 112, 83, 25, '#11161F', 1.1)}
  ${text(monoMed, 'DWG NO. KW-408 // 5-AXIS OEM', 514, 80, 14, '#4A5362', 0.8)}
  <rect x="858" y="57" width="282" height="32" fill="#1445C0"/>
  ${text(monoBold, '25-PC PROTO TO 5,000+ LOT', 874, 78, 13.5, '#FFFFFF', 0.6)}

  <!-- Main Brochure Headline -->
  ${text(monoBold, '01 // 5-AXIS CNC MACHINING, DIE-CASTING & IP68 ACTUATORS', 68, 170, 14.5, '#1445C0', 1.1)}
  ${text(displayBold, line1, 68, 260, size, '#11161F', track)}
  ${text(displayMed, line2, 68, 260 + Math.round(size * 1.16), size, '#1445C0', track)}

  <!-- Copper Tolerance Dimension Leader -->
  <line x1="68" y1="432" x2="782" y2="432" stroke="#9A4A17" stroke-width="1.6"/>
  <line x1="68" y1="424" x2="68" y2="440" stroke="#9A4A17" stroke-width="1.6"/>
  <line x1="782" y1="424" x2="782" y2="440" stroke="#9A4A17" stroke-width="1.6"/>
  <rect x="308" y="418" width="234" height="28" fill="#F4E6DC" stroke="#9A4A17" stroke-width="1.2"/>
  ${text(monoBold, 'CTQ BORE +/- 0.005 MM', 324, 437, 13.5, '#9A4A17', 0.7)}
  ${text(monoMed, '7075-T6 · 6061-T6 · 316L // SERIALIZED BRIDGE CMM REPORTS', 68, 488, 15, '#4A5362', 0.9)}

  <!-- Right Orthographic Exploded Schematic Column -->
  ${text(monoMed, 'EXPLODED ASSEMBLY // KW-408', 858, 150, 13.5, '#4A5362', 0.8)}
  <rect x="858" y="168" width="282" height="162" fill="#FAFBFD" stroke="#11161F" stroke-width="1.5"/>
  <line x1="872" y1="249" x2="1126" y2="249" stroke="#7F8C9F" stroke-width="1" stroke-dasharray="7 3 2 3"/>
  <rect x="886" y="216" width="22" height="66" fill="#F4E6DC" stroke="#9A4A17" stroke-width="1.5"/>
  <rect x="924" y="196" width="84" height="106" fill="#DCE5FA" stroke="#1445C0" stroke-width="1.8"/>
  <rect x="942" y="220" width="48" height="58" fill="#FAFBFD" stroke="#11161F" stroke-width="1.3"/>
  <rect x="1024" y="208" width="30" height="82" fill="#E5E9F0" stroke="#11161F" stroke-width="1.5"/>
  <rect x="1070" y="220" width="42" height="58" fill="#D8DFE9" stroke="#11161F" stroke-width="1.5"/>
  ${text(monoBold, '01', 932, 212, 12, '#1445C0', 0.4)}
  ${text(monoBold, '02', 891, 210, 11, '#9A4A17', 0.4)}
  ${text(monoBold, '03', 1031, 203, 11, '#11161F', 0.4)}

  <!-- Volume Break & Dispatch Telemetry -->
  <line x1="858" y1="356" x2="1140" y2="356" stroke="#C2CBD8" stroke-width="1.2"/>
  ${text(monoMed, 'EX-WORKS PROTOTYPE LEAD', 858, 382, 13, '#4A5362', 0.7)}
  ${text(displayBold, '9 Business Days', 858, 422, 34, '#11161F', -0.8)}
  <line x1="858" y1="444" x2="1140" y2="444" stroke="#C2CBD8" stroke-width="1.2"/>
  ${text(monoMed, 'VOLUME BREAK (KW-408)', 858, 470, 13, '#4A5362', 0.7)}
  ${text(displayBold, '$48.00 -> $19.40', 858, 510, 31, '#1445C0', -0.8)}

  <!-- Bottom Vernier Caliper Scale -->
  ${ticks}
  ${text(monoMed, 'EXW · FCA · DAP · DDP // GLOBAL OEM HARDWARE EXPORT', 68, 571, 15, '#11161F', 0.9)}
  ${text(monoMed, 'SCALE 1:1', 1044, 571, 15, '#4A5362', 0.9)}
</svg>`;

const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
