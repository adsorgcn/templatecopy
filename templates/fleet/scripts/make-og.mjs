// Generates public/og.png (1200x630 share plate) from an orthographic coachbuilder SVG.
// Run after editing site.name or site.tagline in src/site.config.ts: npm run og
// All text is converted to SVG <path> outlines with opentype.js using static Fontsource
// WOFF packages, so sharp renders identically without relying on system fonts.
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

const displayBold = load('@fontsource/manrope/files/manrope-latin-700-normal.woff');
const displaySemi = load('@fontsource/manrope/files/manrope-latin-600-normal.woff');
const mono = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const { name, tagline } = site;
const words = tagline.split(' ');
const mid = Math.ceil(words.length / 2);
const line1 = words.slice(0, mid).join(' ');
const raw2 = words.slice(mid).join(' ');
const line2 = raw2.endsWith('.') ? raw2 : `${raw2}.`;

const maxW = 700;
const baseSize = 54;
const size = Math.min(
  baseSize,
  Math.floor(
    (baseSize * maxW) /
      Math.max(width(displayBold, line1, baseSize, -1.5), width(displayBold, line2, baseSize, -1.5), 1),
  ),
);
const track = (-1.5 * size) / baseSize;

const ticks = Array.from({ length: 23 }, (_, i) => {
  const x = 64 + i * 48.6;
  const major = i % 5 === 0;
  return `<line x1="${x.toFixed(1)}" y1="538" x2="${x.toFixed(1)}" y2="${major ? 523 : 530}" stroke="#111417" stroke-width="${major ? 1.5 : 1}"/>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <!-- Silver-stone ground & showroom plinth -->
  <rect width="1200" height="630" fill="#F2F3F5"/>
  <rect x="34" y="34" width="1132" height="562" fill="#FBFCFD" stroke="#111417" stroke-width="2"/>
  <rect x="794" y="34" width="372" height="504" fill="#E6E8ED"/>
  <line x1="794" y1="34" x2="794" y2="596" stroke="#111417" stroke-width="2"/>
  <line x1="34" y1="108" x2="1166" y2="108" stroke="#111417" stroke-width="2"/>
  <line x1="34" y1="538" x2="1166" y2="538" stroke="#111417" stroke-width="2"/>

  <!-- Top Specification Masthead -->
  <rect x="64" y="54" width="34" height="34" fill="#124E37" stroke="#111417" stroke-width="1.5"/>
  <circle cx="81" cy="71" r="10" fill="none" stroke="#FFFFFF" stroke-width="1.8"/>
  <line x1="81" y1="61" x2="81" y2="81" stroke="#FFFFFF" stroke-width="1.5"/>
  <line x1="71" y1="71" x2="91" y2="71" stroke="#FFFFFF" stroke-width="1.5"/>
  ${text(displayBold, name.toUpperCase(), 112, 80, 26, '#111417', 1.4)}
  ${text(mono, 'SPEC LEDGER // GT-EV-MARINE', 474, 77, 14, '#4A515C', 0.9)}
  <rect x="822" y="54" width="316" height="34" fill="#124E37"/>
  ${text(mono, 'HANDED OVER FULL · 98%+ SOC', 842, 76, 13.5, '#FFFFFF', 0.8)}

  <!-- Left Editorial Plinth Headline -->
  ${text(mono, '01 // COACHBUILT GRAND TOURERS, EV WAGONS & COASTAL CRUISERS', 64, 166, 14, '#124E37', 1.1)}
  ${text(displayBold, line1, 64, 248, size, '#111417', track)}
  ${text(displaySemi, line2, 64, 248 + Math.round(size * 1.18), size, '#124E37', track)}

  <!-- Orthographic Side-Profile GT Coupe Blueprint -->
  <rect x="64" y="346" width="696" height="162" fill="#F2F3F5" stroke="#CDD2DC" stroke-width="1.5"/>
  <line x1="92" y1="468" x2="732" y2="468" stroke="#111417" stroke-width="1.5"/>
  <!-- Coupe silhouette -->
  <path d="M 148 450 L 140 436 L 154 422 L 268 412 L 358 380 L 496 380 L 604 408 L 656 416 L 664 446 L 642 452 L 164 452 Z" fill="#FBFCFD" stroke="#111417" stroke-width="2"/>
  <path d="M 366 386 L 488 386 L 566 408 L 322 410 Z" fill="#E6E8ED" stroke="#111417" stroke-width="1.5"/>
  <line x1="444" y1="386" x2="440" y2="450" stroke="#111417" stroke-width="1.2"/>
  <!-- Wheels -->
  <circle cx="238" cy="450" r="24" fill="#111417"/>
  <circle cx="238" cy="450" r="14" fill="#F2F3F5" stroke="#124E37" stroke-width="2.5"/>
  <circle cx="566" cy="450" r="24" fill="#111417"/>
  <circle cx="566" cy="450" r="14" fill="#F2F3F5" stroke="#124E37" stroke-width="2.5"/>
  <!-- Wheelbase dimension callout -->
  <line x1="238" y1="478" x2="566" y2="478" stroke="#124E37" stroke-width="1.5"/>
  <line x1="238" y1="471" x2="238" y2="485" stroke="#124E37" stroke-width="1.5"/>
  <line x1="566" y1="471" x2="566" y2="485" stroke="#124E37" stroke-width="1.5"/>
  ${text(mono, 'WB 2,720 MM · LOA 4,640 MM', 312, 496, 12.5, '#124E37', 0.7)}
  ${text(mono, 'VALKYR GT-4 // 680 KM RANGE · 340 L', 92, 372, 12.5, '#4A515C', 0.7)}

  <!-- Right Telemetry Ledger Column -->
  ${text(mono, 'TARIFF DISCOUNTS // MULTI-DAY', 822, 152, 13, '#4A515C', 0.9)}
  <rect x="822" y="170" width="316" height="96" fill="#FBFCFD" stroke="#111417" stroke-width="1.5"/>
  ${text(mono, '7+ DAY GRAND TOUR', 842, 198, 12.5, '#4A515C', 0.8)}
  ${text(displayBold, '-12% DAILY RATE', 842, 240, 28, '#124E37', -0.6)}

  <rect x="822" y="282" width="316" height="96" fill="#FBFCFD" stroke="#111417" stroke-width="1.5"/>
  ${text(mono, '14+ DAY CONTINENT & COAST', 842, 310, 12.5, '#4A515C', 0.8)}
  ${text(displayBold, '-22% DAILY RATE', 842, 352, 28, '#111417', -0.6)}

  <rect x="822" y="394" width="316" height="114" fill="#111417"/>
  <rect x="842" y="414" width="10" height="10" fill="#B45309"/>
  ${text(mono, '4 EUROPEAN HANDOVER DEPOTS', 862, 424, 12.5, '#E6E8ED', 0.7)}
  ${text(mono, 'ZURICH · GENEVA', 842, 458, 15, '#FFFFFF', 1)}
  ${text(mono, 'ANTIBES · BERGEN', 842, 484, 15, '#FFFFFF', 1)}

  <!-- Bottom Scale Bar -->
  ${ticks}
  ${text(mono, 'LAND TOURING · 800V WAGONS · OVERLAND CAMPERS · 42FT DAYCRUISERS', 64, 574, 14.5, '#111417', 0.9)}
  ${text(mono, 'SCALE 1:20', 1044, 574, 14.5, '#4A515C', 0.9)}
</svg>`;

const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
