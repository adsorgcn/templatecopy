// Builds public/og.png (1200×630 share image) from an editorial ledger SVG.
// Run after updating name or tagline in src/site.config.ts:  npm run og
// Text is converted to vector outlines using opentype.js + static @fontsource/*.woff
// so the generated PNG renders identically on every build machine.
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

const serif = load('@fontsource/crimson-pro/files/crimson-pro-latin-500-normal.woff');
const serifItalic = load('@fontsource/crimson-pro/files/crimson-pro-latin-500-italic.woff');
const mono = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(1)}" fill="${fill}"/>`;
};
const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const { name, tagline } = site;

// Split tagline cleanly near its midpoint on a word boundary
const words = tagline.trim().split(/\s+/);
const mid = Math.ceil(words.length / 2);
const line1 = words.slice(0, mid).join(' ');
const rest = words.slice(mid).join(' ');
const line2 = rest ? (/[.!?]$/.test(rest) ? rest : `${rest}.`) : '';

const maxW = 1200 - 112 * 2;
const size = Math.min(
  82,
  Math.floor((82 * maxW) / Math.max(width(serif, line1, 82, -1.8), width(serifItalic, line2, 82, -1.8), 1)),
);
const track = (-1.8 * size) / 82;

const rulings = Array.from({ length: 11 }, (_, i) => {
  const y = 96 + i * 44;
  return `<line x1="52" y1="${y}" x2="1148" y2="${y}" stroke="#D6CFC1" stroke-opacity="0.55" stroke-width="1"/>`;
}).join('');

const rosette = Array.from({ length: 12 }, (_, i) => {
  const angle = i * 15;
  return `<ellipse cx="980" cy="215" rx="115" ry="44" transform="rotate(${angle} 980 215)" fill="none" stroke="#115738" stroke-opacity="0.16" stroke-width="1"/>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#ECE7DD"/>
  <rect x="24" y="24" width="1152" height="582" rx="20" fill="#F7F4EE" stroke="#D6CFC1" stroke-width="1.5"/>
  <rect x="40" y="40" width="1120" height="550" rx="12" fill="none" stroke="#115738" stroke-opacity="0.28" stroke-width="1"/>
  ${rulings}
  <line x1="820" y1="52" x2="820" y2="578" stroke="#D6CFC1" stroke-opacity="0.65" stroke-width="1" stroke-dasharray="4 4"/>
  ${rosette}
  <circle cx="980" cy="215" r="46" fill="#F7F4EE" stroke="#115738" stroke-opacity="0.35" stroke-width="1.2"/>
  <circle cx="980" cy="215" r="6" fill="#99411B"/>

  <g transform="translate(96 92)">
    <rect width="38" height="38" rx="8" fill="#ECE7DD" stroke="#115738" stroke-width="1.5"/>
    <line x1="19" y1="9" x2="19" y2="29" stroke="#141816" stroke-width="1.5"/>
    <line x1="9" y1="13" x2="29" y2="13" stroke="#115738" stroke-width="1.8"/>
    <line x1="10" y1="19" x2="16" y2="19" stroke="#99411B" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="22" y1="19" x2="28" y2="19" stroke="#115738" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="19" cy="28" r="1.8" fill="#115738"/>
  </g>
  ${text(serif, name, 148, 121, 34, '#141816', -0.4)}
  ${text(mono, 'FOLIO 01 // DOUBLE-ENTRY LEDGER API', 96, 198, 15, '#99411B', 1.6)}

  ${text(serif, line1, 96, 316, size, '#141816', track)}
  ${line2 ? text(serifItalic, line2, 96, 408, size, '#115738', track) : ''}

  <line x1="96" y1="496" x2="1104" y2="496" stroke="#141816" stroke-opacity="0.18" stroke-width="1.5"/>
  <line x1="96" y1="501" x2="1104" y2="501" stroke="#115738" stroke-opacity="0.45" stroke-width="1"/>
  <circle cx="104" cy="542" r="5" fill="#115738"/>
  ${text(mono, 'DEBITS == CREDITS  ·  BALANCED 0.00 DELTA  ·  MULTI-CURRENCY SETTLEMENT', 122, 548, 16, '#4F5652', 1.2)}
</svg>`;

writeFileSync(join(root, 'scripts/og.svg'), svg);
const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
