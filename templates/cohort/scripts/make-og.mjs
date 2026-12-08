// Draws the default share image (public/og.png, 1200×630) from code.
// Run after changing the site name or tagline:  npm run og
// Text is turned into outlines with the site's own display font, so the image
// looks the same on every machine. Needs the dev dependencies (sharp, opentype.js).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';
import opentype from 'opentype.js';
import { hill, smoothPath } from '../src/lib/terrain.ts';
import { site } from '../src/site.config.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fontFile = join(root, 'node_modules/@fontsource/young-serif/files/young-serif-latin-400-normal.woff');
const buf = readFileSync(fontFile);
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));

const C = { paper: '#f2ecdf', deep: '#e7decb', forest: '#1d3a2e', moss: '#4a5f52', coral: '#f07f61' };
const text = (str, x, y, size, fill, spacing = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacing });
  return `<path d="${p.toPathData(1)}" fill="${fill}"/>`;
};
const width = (str, size) => font.getAdvanceWidth(str, size);

// terrain on the right
const big = hill(`${site.name}-og`, { cx: 930, cy: 250, r: 330, rings: 13, wobble: 0.2, drift: 0.32, points: 48, decimals: 0 });
const small = hill(`${site.name}-og-b`, { cx: 1150, cy: 640, r: 160, rings: 6, wobble: 0.3, drift: 0.3, points: 36, decimals: 0 });
const [sx, sy] = big.summit;
const route = smoothPath([[700, 604], [790, 530], [745, 430], [860, 365], [885, 285], [sx, sy]]);

const headline = [site.hero.title, site.hero.accent];
const size = 84;
const lineH = 88;
const x0 = 80;
const y0 = 250;
const underlineW = width(headline[1], size);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${C.paper}"/>
  <g fill="none" stroke="${C.forest}">
    ${[...small.rings, ...big.rings].map((d, i) => `<path d="${d}" stroke-opacity="${i % 4 === 0 ? 0.36 : 0.17}" stroke-width="${i % 4 === 0 ? 2 : 1.2}"/>`).join('')}
  </g>
  <path d="${route}" fill="none" stroke="${C.paper}" stroke-width="14" stroke-linecap="round"/>
  <path d="${route}" fill="none" stroke="${C.coral}" stroke-width="6" stroke-dasharray="14 11" stroke-linecap="round"/>
  <g transform="translate(${sx} ${sy})">
    <path d="M0 0V-64" stroke="${C.forest}" stroke-width="4" stroke-linecap="round"/>
    <path d="M0 -64H42L32 -51L42 -38H0Z" fill="${C.coral}" stroke="${C.forest}" stroke-width="3" stroke-linejoin="round"/>
    <circle r="7" fill="${C.forest}"/>
  </g>
  <circle cx="700" cy="604" r="13" fill="${C.coral}" stroke="${C.forest}" stroke-width="4"/>

  <defs><linearGradient id="veil" x1="0" x2="1"><stop offset="0" stop-color="${C.paper}" stop-opacity=".92"/><stop offset=".55" stop-color="${C.paper}" stop-opacity=".75"/><stop offset="1" stop-color="${C.paper}" stop-opacity="0"/></linearGradient></defs>
  <rect x="0" y="0" width="690" height="630" fill="url(#veil)"/>
  <g transform="translate(${x0} 84) scale(1.6)">
    <path d="M4.5 27.5 18.5 24 8 18.5 22 14 12.5 9.5 21.5 6.8" fill="none" stroke="${C.forest}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="25.4" cy="5.6" r="3.6" fill="${C.coral}" stroke="${C.forest}" stroke-width="1.6"/>
  </g>
  ${text(site.name, x0 + 66, 124, 38, C.forest)}
  ${headline.map((l, i) => text(l, x0, y0 + i * lineH, size, C.forest, -0.02)).join('')}
  <g fill="${C.coral}">
    ${Array.from({ length: Math.floor(underlineW / 34) }, (_, i) => `<rect x="${x0 + 4 + i * 34}" y="${y0 + lineH + 16}" width="22" height="7" rx="2"/>`).join('')}
  </g>
  ${text(site.tagline, x0, 520, 30, C.moss)}
  <rect x="${x0}" y="556" width="8" height="18" rx="1.5" fill="${C.coral}"/>
  ${text(site.url.replace(/^https?:\/\//, ''), x0 + 22, 573, 24, C.moss)}
</svg>`;

const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
