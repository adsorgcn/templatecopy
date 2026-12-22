// Builds public/og.png (1200×630 share image) from a letterpress menu SVG.
// Run after changing the venue name or tagline in src/site.config.ts: npm run og
// All text is converted to outline <path> elements using opentype.js and the
// site's own static font files (@fontsource/playfair-display & jetbrains-mono)
// so rendering is deterministic on every machine.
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

const serifBold = load('@fontsource/playfair-display/files/playfair-display-latin-600-normal.woff');
const serifItalic = load('@fontsource/playfair-display/files/playfair-display-latin-400-italic.woff');
const mono = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(1)}" fill="${fill}"/>`;
};

const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const textCentered = (font, str, cx, y, size, fill, spacingPx = 0) => {
  const w = width(font, str, size, spacingPx);
  return text(font, str, cx - w / 2, y, size, fill, spacingPx);
};

const { name, tagline } = site;
const cut = tagline.includes(',') ? tagline.indexOf(',') + 1 : Math.ceil(tagline.length / 2);
const line1 = tagline.slice(0, cut).trim();
const line2 = tagline.slice(cut).trim();

const maxW = 920;
const nameSize = Math.min(82, Math.floor((82 * maxW) / Math.max(width(serifBold, name, 82, -1), 1)));
const tagSize = Math.min(
  44,
  Math.floor((44 * maxW) / Math.max(width(serifItalic, line1, 44, -0.4), width(serifItalic, line2, 44, -0.4), 1)),
);

// Engraved double hairline frame with notched corners
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="paper" cx="50%" cy="42%" r="72%">
      <stop offset="0%" stop-color="#FCF8F0"/>
      <stop offset="65%" stop-color="#FAF5EB"/>
      <stop offset="100%" stop-color="#EFE6D5"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#paper)"/>

  <!-- Outer notched letterpress border -->
  <path d="M72 44 H1128 A28 28 0 0 0 1156 72 V558 A28 28 0 0 0 1128 586 H72 A28 28 0 0 0 44 558 V72 A28 28 0 0 0 72 44 Z"
        fill="none" stroke="#7D1C2A" stroke-width="2"/>
  <path d="M80 54 H1120 A22 22 0 0 0 1142 76 V554 A22 22 0 0 0 1120 576 H80 A22 22 0 0 0 58 554 V76 A22 22 0 0 0 80 54 Z"
        fill="none" stroke="#1B1614" stroke-opacity="0.35" stroke-width="1"/>

  <!-- Corner registration ornaments -->
  <circle cx="88" cy="84" r="3" fill="#7D1C2A"/>
  <circle cx="1112" cy="84" r="3" fill="#7D1C2A"/>
  <circle cx="88" cy="546" r="3" fill="#7D1C2A"/>
  <circle cx="1112" cy="546" r="3" fill="#7D1C2A"/>

  <!-- Top Roman heading -->
  ${textCentered(mono, 'EVENING HEARTH SHEET  ·  BY THE GLASS  ·  MORNING LARDER', 600, 118, 15, '#5B4E46', 2.4)}
  <line x1="250" y1="138" x2="950" y2="138" stroke="#CBBBA0" stroke-width="1"/>

  <!-- Woodcut Hearth Emblem -->
  <g transform="translate(600, 198)">
    <circle cx="0" cy="0" r="36" fill="#EFE6D5" stroke="#7D1C2A" stroke-width="1.5"/>
    <circle cx="0" cy="0" r="31" fill="none" stroke="#7D1C2A" stroke-opacity="0.4" stroke-width="0.8" stroke-dasharray="2 2"/>
    <path d="M0 -21c3 9 13 14 13 25 0 8.5-6 14.5-13 14.5S-13 12.5-13 4c0-6.5 3.5-11 6.5-14.5-.5 4 1.5 7 4 8-1.6-6-.2-12.8 2.5-18.5Z" fill="#7D1C2A"/>
    <path d="M0 -2c2 3.5 4.8 5.8 4.8 10.2 0 3.3-2.2 5.8-4.8 5.8s-4.8-2.5-4.8-5.8C-4.8 3.8-2 1.5 0 -2Z" fill="#FAF5EB"/>
  </g>

  <!-- Main Venue Nameplate -->
  ${textCentered(serifBold, name, 600, 326, nameSize, '#1B1614', -0.8)}

  <!-- Decorative diamond rule -->
  <line x1="410" y1="358" x2="582" y2="358" stroke="#7D1C2A" stroke-width="1.2"/>
  <polygon points="600,351 607,358 600,365 593,358" fill="#7D1C2A"/>
  <line x1="618" y1="358" x2="790" y2="358" stroke="#7D1C2A" stroke-width="1.2"/>

  <!-- Tagline in italic display serif -->
  ${textCentered(serifItalic, line1, 600, 418, tagSize, '#5B4E46', -0.2)}
  ${line2 ? textCentered(serifItalic, line2, 600, 472, tagSize, '#7D1C2A', -0.2) : ''}

  <!-- Bottom Dotted Price-Leader Rule & Stamp -->
  <line x1="160" y1="518" x2="1040" y2="518" stroke="#CBBBA0" stroke-width="1.2" stroke-dasharray="2 6"/>
  ${textCentered(mono, '36 SEATS  ·  CELLAR PRIVATE ROOM  ·  ZERO-PROOF FERMENTS', 600, 552, 15, '#35542E', 2.2)}
</svg>`;

writeFileSync(join(root, 'scripts/og.svg'), svg);
const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
