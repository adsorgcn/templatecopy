// Generates public/og.png (1200x630 dark exhibition brand book plate) from an architectural compass-arrow & swatch mosaic SVG.
// Run after editing site.name or site.tagline in src/site.config.ts: npm run og
// All text is converted to SVG <path> outlines via opentype.js using static Fontsource WOFF files.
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

const displayBold = load('@fontsource/fraunces/files/fraunces-latin-700-normal.woff');
const displayItalic = load('@fontsource/fraunces/files/fraunces-latin-600-italic.woff');
const mono = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff');
const monoBold = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const caliperCross = (cx, cy, stroke = '#9DA4B0') =>
  `<line x1="${cx - 8}" y1="${cy}" x2="${cx + 8}" y2="${cy}" stroke="${stroke}" stroke-width="1.5"/>` +
  `<line x1="${cx}" y1="${cy - 8}" x2="${cx}" y2="${cy + 8}" stroke="${stroke}" stroke-width="1.5"/>`;

const { name, tagline } = site;
const words = tagline.split(/\s+/);
const third = Math.ceil(words.length / 3);
const line1 = words.slice(0, third).join(' ');
const line2 = words.slice(third, third * 2).join(' ');
const line3 = words.slice(third * 2).join(' ');

const maxW = 680;
const baseSize = 52;
const longest = Math.max(
  width(displayBold, line1, baseSize, 0.3),
  width(displayBold, line2, baseSize, 0.3),
  width(displayItalic, line3, baseSize, 0.3),
  1,
);
const size = Math.min(baseSize, Math.floor((baseSize * maxW) / longest));

const gridLines = [
  ...Array.from({ length: 12 }, (_, i) => {
    const x = 816 + i * 32;
    return `<line x1="${x}" y1="108" x2="${x}" y2="372" stroke="#2E343E" stroke-width="1" opacity="0.65"/>`;
  }),
  ...Array.from({ length: 9 }, (_, i) => {
    const y = 108 + i * 32;
    return `<line x1="816" y1="${y}" x2="1166" y2="${y}" stroke="#2E343E" stroke-width="1" opacity="0.65"/>`;
  }),
].join('');

const swatches = [
  { hex: '#101215', label: '01', ink: '#F3F4F6' },
  { hex: '#181B20', label: '02', ink: '#F3F4F6' },
  { hex: '#21252C', label: '03', ink: '#F3F4F6' },
  { hex: '#F3F4F6', label: '04', ink: '#101215' },
  { hex: '#9DA4B0', label: '05', ink: '#101215' },
  { hex: '#F4B942', label: '06', ink: '#101215' },
  { hex: '#E04F33', label: '07', ink: '#101215' },
  { hex: '#3B82F6', label: '08', ink: '#101215' },
];

const swatchTiles = swatches
  .map((s, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    const x = 838 + col * 78;
    const y = 396 + row * 64;
    return (
      `<rect x="${x}" y="${y}" width="68" height="52" rx="4" fill="${s.hex}" stroke="#2E343E" stroke-width="1.2"/>` +
      text(monoBold, s.label, x + 10, y + 32, 13, s.ink, 0.5)
    );
  })
  .join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#101215"/>
  <!-- Exhibition frame -->
  <rect x="34" y="34" width="1132" height="562" fill="#181B20" stroke="#2E343E" stroke-width="2"/>
  <rect x="816" y="108" width="350" height="430" fill="#101215"/>
  ${gridLines}
  <line x1="816" y1="34" x2="816" y2="596" stroke="#2E343E" stroke-width="2"/>
  <line x1="34" y1="108" x2="1166" y2="108" stroke="#2E343E" stroke-width="2"/>
  <line x1="34" y1="538" x2="1166" y2="538" stroke="#2E343E" stroke-width="2"/>

  ${caliperCross(34, 34, '#F4B942')}${caliperCross(1166, 34, '#F4B942')}
  ${caliperCross(34, 596, '#F4B942')}${caliperCross(1166, 596, '#F4B942')}
  ${caliperCross(816, 108)}${caliperCross(816, 538)}

  <!-- Top Masthead -->
  <rect x="66" y="54" width="34" height="34" rx="5" fill="#21252C" stroke="#2E343E" stroke-width="1.5"/>
  <path d="M83 60 L93 72 L86.5 72 L86.5 83 L79.5 83 L79.5 72 L73 72 Z" fill="#F4B942"/>
  ${text(displayBold, name, 114, 81, 28, '#F3F4F6', 0.4)}
  ${text(mono, 'MERIDIAN TRANSIT // BRAND & TOKEN STANDARD', 420, 77, 13, '#9DA4B0', 0.8)}
  <rect x="842" y="54" width="298" height="34" rx="4" fill="#F4B942"/>
  ${text(monoBold, 'STD V2.4 · WCAG 2.1 AAA/AA', 862, 76, 13.5, '#101215', 0.7)}

  <!-- Left Exhibition Editorial Column -->
  ${text(mono, '01 // LIVING BRAND MANUAL & W3C DESIGN TOKENS', 68, 166, 14, '#F4B942', 1.1)}
  ${text(displayBold, line1, 68, 246, size, '#F3F4F6', 0.3)}
  ${text(displayBold, line2, 68, 246 + Math.round(size * 1.22), size, '#F3F4F6', 0.3)}
  ${text(displayItalic, line3, 68, 246 + Math.round(size * 2.44), size, '#F4B942', 0.3)}

  <!-- Governance Badges -->
  <rect x="68" y="438" width="236" height="32" rx="4" fill="#F4B942"/>
  ${text(monoBold, 'MT-COAT 01-08 PALETTE', 84, 459, 13, '#101215', 0.7)}
  <rect x="316" y="438" width="224" height="32" rx="4" fill="#21252C" stroke="#2E343E" stroke-width="1.5"/>
  ${text(mono, '1.5X SAFE-ZONE CALIPER', 332, 459, 13, '#F3F4F6', 0.7)}
  <rect x="552" y="438" width="210" height="32" rx="4" fill="#21252C" stroke="#2E343E" stroke-width="1.5"/>
  ${text(mono, 'PAIRWISE CONTRAST LAB', 568, 459, 13, '#34D399', 0.7)}
  ${text(mono, '4 RAIL CORRIDORS · 6 FERRY CROSSINGS · 82 MULTIMODAL STATIONS', 68, 504, 13.5, '#9DA4B0', 0.8)}

  <!-- Right Compass-Arrow Specimen with 1.5x Caliper Overlay -->
  <rect x="866" y="132" width="250" height="216" rx="6" fill="#181B20" stroke="#2E343E" stroke-width="1.5"/>
  <rect x="896" y="154" width="190" height="172" fill="none" stroke="#F4B942" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.8"/>
  <circle cx="991" cy="240" r="62" fill="none" stroke="#9DA4B0" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.6"/>
  <path d="M991 182 L1041 242 L1009 242 L1009 296 L973 296 L973 242 L941 242 Z" fill="#F4B942"/>
  <path d="M991 206 L1017 238 L1000 238 L1000 280 L982 280 L982 238 L965 238 Z" fill="#101215"/>
  <circle cx="991" cy="182" r="4" fill="#F3F4F6"/>
  ${text(mono, '1.5X CLEAR SPACE', 928, 148, 11, '#F4B942', 0.7)}

  <!-- Swatch Mosaic -->
  <line x1="816" y1="372" x2="1166" y2="372" stroke="#2E343E" stroke-width="1.5"/>
  ${swatchTiles}

  <!-- Bottom Rule -->
  ${text(mono, 'MERIDIAN TRANSIT IDENTITY & DESIGN STANDARDS OFFICE', 68, 573, 13.5, '#9DA4B0', 0.9)}
  ${text(monoBold, 'CANON // EDITION 2.4', 964, 573, 13.5, '#F3F4F6', 0.9)}
</svg>`;

const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
