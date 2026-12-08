// Builds public/og.png (1200×630 share image) from an SVG drawn here.
// Run after changing the name or tagline in src/site.config.ts:  npm run og
// Text is turned into outlines with the site's own fonts (Bodoni Moda for the
// headline, JetBrains Mono for the readout line), so the image looks the same on
// every machine. Needs the dev dependencies (sharp, opentype.js, @fontsource/*).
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
const serif = load('@fontsource/bodoni-moda/files/bodoni-moda-latin-400-normal.woff');
const serifItalic = load('@fontsource/bodoni-moda/files/bodoni-moda-latin-400-italic.woff');
const mono = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff');

// letter spacing is given in px, like CSS; opentype.js wants it in em
const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(1)}" fill="${fill}"/>`;
};
const width = (font, str, size, spacingPx = 0) => font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const { name, tagline } = site;

// Split the tagline after the comma (or in half) so it sits on two lines.
const cut = tagline.includes(',') ? tagline.indexOf(',') + 1 : Math.ceil(tagline.length / 2);
const line1 = tagline.slice(0, cut).trim();
const line2 = tagline.slice(cut).trim() + (tagline.slice(cut).trim() ? '.' : '');

// Headline is 96px; a longer tagline shrinks to keep a 96px right margin.
const maxW = 1200 - 96 * 2;
const size = Math.min(96, Math.floor(96 * maxW / Math.max(width(serif, line1, 96, -2), width(serifItalic, line2, 96, -2), 1)));
const track = (-2 * size) / 96;

const rays = Array.from({ length: 9 }, (_, i) => {
  const y = 240 + i * 70;
  return `<line x1="110" y1="70" x2="1200" y2="${y}" stroke="#FFE6C4" stroke-opacity="${(0.05 + (i % 3) * 0.04).toFixed(2)}" stroke-width="1"/>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14110F"/><stop offset="1" stop-color="#0A0908"/></linearGradient>
    <linearGradient id="cone" x1="0" y1="0" x2="1" y2="0.7"><stop offset="0" stop-color="#FFE6C4" stop-opacity="0.5"/><stop offset="0.5" stop-color="#FFB55E" stop-opacity="0.12"/><stop offset="1" stop-color="#FFB55E" stop-opacity="0"/></linearGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="#FFE6C4" stop-opacity="0.9"/><stop offset="0.3" stop-color="#FFB55E" stop-opacity="0.35"/><stop offset="1" stop-color="#FFB55E" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <path d="M110 70 L1200 230 L1200 760 Z" fill="url(#cone)"/>
  ${rays}
  <circle cx="110" cy="70" r="150" fill="url(#glow)"/>
  <circle cx="110" cy="70" r="9" fill="#FFF4E4"/>
  <g transform="translate(96 470)">
    <path d="M7.5 9.5 30 15v14.5H18Z" fill="#FFB55E" opacity="0.85"/>
    <circle cx="7.5" cy="9.5" r="4" fill="#FFE6C4"/>
  </g>
  ${text(serif, name, 140, 496, 30, '#F4EEE6', -0.3)}
  ${text(serif, line1, 96, 330, size, '#F4EEE6', track)}
  ${text(serifItalic, line2, 96, 430, size, '#FFE6C4', track)}
  <line x1="96" y1="540" x2="1104" y2="540" stroke="#2B2621"/>
  ${text(mono, 'EVERY ANSWER, TRACED TO ITS SOURCE', 96, 580, 20, '#958B80', 2)}
</svg>`;

writeFileSync(join(root, 'scripts/og.svg'), svg);
const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
