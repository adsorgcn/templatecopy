// Builds public/og.png (1200×630 share card) using outline paths only.
// Run after changing name or tagline in src/site.config.ts:  npm run og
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

const displayBold = load('@fontsource/syne/files/syne-latin-700-normal.woff');
const displaySemi = load('@fontsource/syne/files/syne-latin-600-normal.woff');
const mono = load('@fontsource/fira-code/files/fira-code-latin-500-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(1)}" fill="${fill}"/>`;
};
const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const { name, tagline, station } = site;

// Wrap tagline neatly into two lines
const words = tagline.split(/\s+/);
const mid = Math.ceil(words.length / 2);
const line1 = words.slice(0, mid).join(' ');
const line2 = words.slice(mid).join(' ');

const maxW = 1200 - 160;
const rawSize = 54;
const scale = Math.min(
  1,
  maxW / Math.max(width(displayBold, line1, rawSize, -1), width(displaySemi, line2, rawSize, -1), 1),
);
const headSize = Math.floor(rawSize * scale);

// 44-bar broadcast studio waveform across the console window
const bars = Array.from({ length: 44 }, (_, i) => {
  const x = 84 + i * 23.6;
  const env = Math.sin((Math.PI * (i + 2)) / 47);
  const mod = 0.55 + 0.45 * Math.sin(i * 0.72 + 1.4);
  const h = Math.round(18 + env * mod * 86);
  const y = 216 - Math.round(h / 2);
  const lit = i < 27;
  const fill = lit ? '#FF6B4A' : '#28303D';
  const op = lit ? (i === 26 ? '1' : '0.88') : '0.9';
  return `<rect x="${x.toFixed(1)}" y="${y}" width="11" height="${h}" rx="3" fill="${fill}" opacity="${op}"/>`;
}).join('');

// Subtle studio console grid ticks
const ticks = Array.from({ length: 11 }, (_, i) => {
  const x = 84 + i * 103.2;
  return `<line x1="${x.toFixed(1)}" y1="138" x2="${x.toFixed(1)}" y2="294" stroke="#28303D" stroke-dasharray="2 5" stroke-opacity="0.55"/>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0E1217"/>
      <stop offset="1" stop-color="#0B0D10"/>
    </linearGradient>
    <radialGradient id="vuGlow" cx="0.52" cy="0.34" r="0.48">
      <stop offset="0" stop-color="#FF6B4A" stop-opacity="0.22"/>
      <stop offset="0.6" stop-color="#FF6B4A" stop-opacity="0.05"/>
      <stop offset="1" stop-color="#FF6B4A" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#vuGlow)"/>
  <rect x="44" y="40" width="1112" height="550" rx="22" fill="#14181F" fill-opacity="0.72" stroke="#28303D" stroke-width="1.5"/>

  <!-- Top console status bar -->
  <circle cx="88" cy="86" r="6" fill="#4ADE80"/>
  <circle cx="88" cy="86" r="12" fill="#4ADE80" fill-opacity="0.18"/>
  ${text(mono, `ON AIR  ·  ${station.callSign}  ·  ${station.audioSpec}`, 112, 92, 16, '#98A1B0', 1.2)}
  ${text(mono, name.toUpperCase(), 1116 - width(mono, name.toUpperCase(), 17, 2.5), 92, 17, '#F2EFE8', 2.5)}
  <line x1="80" y1="118" x2="1120" y2="118" stroke="#28303D"/>

  <!-- Waveform console bay -->
  <rect x="72" y="138" width="1056" height="156" rx="14" fill="#0B0D10" stroke="#28303D"/>
  ${ticks}
  ${bars}
  <line x1="709" y1="138" x2="709" y2="294" stroke="#FF6B4A" stroke-width="2"/>
  <circle cx="709" cy="138" r="4.5" fill="#FF6B4A"/>

  <!-- Show title and tagline -->
  ${text(mono, `BROADCAST ARCHIVE & STUDIO DISPATCH`, 80, 352, 16, '#FF6B4A', 1.8)}
  ${text(displayBold, line1, 80, 422, headSize, '#F2EFE8', -1)}
  ${text(displaySemi, line2, 80, 488, headSize, '#98A1B0', -1)}

  <!-- Bottom console rule -->
  <line x1="80" y1="530" x2="1120" y2="530" stroke="#28303D"/>
  ${text(mono, `${name.toUpperCase()}  ·  ${station.cadence.toUpperCase()}`, 80, 564, 16, '#F2EFE8', 1.4)}
  ${text(
    mono,
    'RSS · CHAPTERS · FULL TRANSCRIPTS',
    1120 - width(mono, 'RSS · CHAPTERS · FULL TRANSCRIPTS', 15, 1.2),
    564,
    15,
    '#98A1B0',
    1.2,
  )}
</svg>`;

const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
