// Generates public/og.png (1200x630 broadsheet share plate) from an editorial front-page vector SVG.
// Run after editing site.name or site.tagline in src/site.config.ts: npm run og
// All text is converted to SVG <path> outlines via opentype.js using local Fontsource WOFF files
// so sharp renders identically across headless Linux without system fonts.
import { readFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';
import opentype from 'opentype.js';
import { site } from '../src/site.config.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
mkdirSync(join(root, 'public'), { recursive: true });

const load = (file) => {
  const buf = readFileSync(join(root, 'node_modules', file));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};

const serifBold = load('@fontsource/newsreader/files/newsreader-latin-700-normal.woff');
const serifSemi = load('@fontsource/newsreader/files/newsreader-latin-600-normal.woff');
const monoMed = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff');
const monoBold = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

// Word-wrap tagline cleanly into up to 3 lines within 690px
function wrapLines(str, font, size, maxW, maxLines = 3) {
  const words = str.split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (cur && width(font, next, size) > maxW && lines.length < maxLines - 1) {
      lines.push(cur);
      cur = w;
    } else {
      cur = next;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

const { name, tagline, edition } = site;
let headlineSize = 52;
let lines = wrapLines(tagline, serifBold, headlineSize, 690, 3);
while (headlineSize > 34 && lines.some((l) => width(serifBold, l, headlineSize) > 700)) {
  headlineSize -= 2;
  lines = wrapLines(tagline, serifBold, headlineSize, 690, 3);
}

const headlinePaths = lines
  .map((line, idx) => {
    const isLast = idx === lines.length - 1;
    const font = isLast ? serifSemi : serifBold;
    const fill = isLast ? '#A61E18' : '#121315';
    return text(font, line, 66, 266 + idx * Math.round(headlineSize * 1.18), headlineSize, fill, -0.4);
  })
  .join('\n  ');

const gridLines = Array.from({ length: 5 }, (_, i) => {
  const y = 200 + i * 32;
  return `<line x1="846" y1="${y}" x2="1128" y2="${y}" stroke="#CFCBC0" stroke-width="1" stroke-dasharray="3 3"/>`;
}).join('\n  ');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <!-- Broadsheet Newsprint Canvas -->
  <rect width="1200" height="630" fill="#F7F6F1"/>
  <rect x="30" y="30" width="1140" height="570" fill="none" stroke="#121315" stroke-width="2.5"/>
  <rect x="35" y="35" width="1130" height="560" fill="none" stroke="#CFCBC0" stroke-width="1"/>

  <!-- Right Broadsheet Telemetry Ledger Column -->
  <rect x="814" y="118" width="351" height="422" fill="#ECEAE2"/>
  <line x1="814" y1="118" x2="814" y2="540" stroke="#121315" stroke-width="1.5"/>

  <!-- Masthead Double Rule -->
  <line x1="35" y1="114" x2="1165" y2="114" stroke="#121315" stroke-width="2.5"/>
  <line x1="35" y1="119" x2="1165" y2="119" stroke="#121315" stroke-width="1"/>

  <!-- Masthead Brand & Issue Stamp -->
  <rect x="66" y="54" width="12" height="42" fill="#A61E18"/>
  ${text(serifBold, name, 90, 88, 42, '#121315', -0.5)}
  ${text(monoMed, 'FINANCIAL & SUPPLY-CHAIN BROADSHEET', 388, 81, 13.5, '#4D5158', 0.8)}
  <rect x="844" y="56" width="292" height="38" fill="#A61E18"/>
  ${text(monoBold, edition.issueLabel, 862, 80, 14, '#FFFFFF', 0.7)}

  <!-- Left Lead Column -->
  <rect x="66" y="152" width="138" height="26" fill="#121315"/>
  ${text(monoBold, '06:00 UTC WIRE', 79, 170, 12.5, '#FFFFFF', 0.7)}
  ${text(monoMed, 'MARITIME · HVDC GRIDS · 300MM SILICON · TRADE POLICY', 220, 170, 13, '#4D5158', 0.6)}

  ${headlinePaths}

  <!-- Bottom Left Verification Ledger -->
  <line x1="66" y1="446" x2="778" y2="446" stroke="#121315" stroke-width="1.5"/>
  <rect x="66" y="464" width="218" height="52" fill="#FFFFFF" stroke="#CFCBC0" stroke-width="1"/>
  ${text(monoMed, '2-MIN WIRE MODE', 82, 485, 11.5, '#4D5158', 0.6)}
  ${text(monoBold, '3 VERIFIED FACTS', 82, 505, 14, '#121315', 0.4)}

  <rect x="298" y="464" width="228" height="52" fill="#FFFFFF" stroke="#CFCBC0" stroke-width="1"/>
  ${text(monoMed, '10-MIN BRIEFING', 314, 485, 11.5, '#4D5158', 0.6)}
  ${text(monoBold, 'THESIS & METRICS', 314, 505, 14, '#1B43A8', 0.4)}

  <rect x="540" y="464" width="238" height="52" fill="#FFFFFF" stroke="#CFCBC0" stroke-width="1"/>
  ${text(monoMed, 'FULL BROADSHEET', 556, 485, 11.5, '#4D5158', 0.6)}
  ${text(monoBold, 'SVG DATA PLATES', 556, 505, 14, '#A61E18', 0.4)}

  <!-- Right Column Chart Plate: 90-Day Container Freight Curve -->
  ${text(monoBold, 'PLATE 01 // NCFI 90-DAY FREIGHT', 844, 152, 12.5, '#121315', 0.6)}
  <rect x="844" y="168" width="292" height="178" fill="#FFFFFF" stroke="#121315" stroke-width="1.5"/>
  ${gridLines}
  <path d="M854 316 L892 308 L930 296 L968 302 L1006 272 L1044 244 L1082 226 L1120 206 L1120 334 L854 334 Z" fill="#A61E18" fill-opacity="0.12"/>
  <path d="M854 316 L892 308 L930 296 L968 302 L1006 272 L1044 244 L1082 226 L1120 206" fill="none" stroke="#A61E18" stroke-width="3"/>
  <path d="M854 322 L892 318 L930 312 L968 308 L1006 296 L1044 282 L1082 270 L1120 258" fill="none" stroke="#1B43A8" stroke-width="2" stroke-dasharray="5 4"/>
  <circle cx="1120" cy="206" r="5" fill="#A61E18"/>
  ${text(monoBold, '$3,420/FEU', 858, 192, 14, '#121315', 0.4)}
  ${text(monoBold, '+4.8%', 1068, 192, 14, '#0E6B45', 0.4)}

  <!-- Right Column Tabular Index Strip -->
  <line x1="844" y1="368" x2="1136" y2="368" stroke="#121315" stroke-width="1.5"/>
  ${text(monoMed, 'BHVD · BALTIC HVDC SPOT', 844, 392, 12, '#4D5158', 0.5)}
  ${text(monoBold, 'EUR 61.40/MWh  -2.1%', 844, 415, 16, '#121315', 0.4)}

  <line x1="844" y1="432" x2="1136" y2="432" stroke="#CFCBC0" stroke-width="1"/>
  ${text(monoMed, 'HWF3 · HELIOS 300MM WAFER', 844, 456, 12, '#4D5158', 0.5)}
  ${text(monoBold, '118.6 PTS      +1.4%', 844, 479, 16, '#0E6B45', 0.4)}

  <line x1="844" y1="496" x2="1136" y2="496" stroke="#CFCBC0" stroke-width="1"/>
  ${text(monoMed, 'CBAM-X · CARBON CLEARING', 844, 518, 12, '#4D5158', 0.5)}
  ${text(monoBold, 'EUR 74.80/T    +0.9%', 844, 535, 14, '#1B43A8', 0.4)}

  <!-- Footer Broadsheet Tape -->
  <line x1="35" y1="540" x2="1165" y2="540" stroke="#121315" stroke-width="1.5"/>
  ${text(monoMed, 'MORNINGWIRE DISPATCH PRESS LTD. // FILED MONDAY-SATURDAY BEFORE 06:00 UTC', 66, 572, 13.5, '#121315', 0.7)}
  ${text(monoBold, 'ISSN 2994-0418', 1002, 572, 13.5, '#4D5158', 0.7)}
</svg>`;

const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
