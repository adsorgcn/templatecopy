// Draws the default share image public/og.png (1200×630) from an SVG.
// Run it after changing the site name or tagline:  npm run og
// Text is turned into outlines with the site's own faces (Newsreader + Schibsted
// Grotesk, static files from the @fontsource dev packages), so the image looks
// the same on every machine. Needs the dev dependencies (sharp, opentype.js).
import sharp from 'sharp';
import opentype from 'opentype.js';
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const config = readFileSync(new URL('src/site.config.ts', root), 'utf8');
const pick = (key) => config.match(new RegExp(`${key}:\\s*'([^']*)'`))?.[1] ?? '';
const name = pick('name') || 'Quill';
const tagline = pick('tagline');
const volume = pick('volume');

const load = (pkg, file) => {
  const buf = readFileSync(new URL(`node_modules/@fontsource/${pkg}/files/${file}`, root));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};
const display = load('newsreader', 'newsreader-latin-600-normal.woff');
const italic = load('newsreader', 'newsreader-latin-400-italic.woff');
const sans = load('schibsted-grotesk', 'schibsted-grotesk-latin-700-normal.woff');

const W = 1200;
const H = 630;
const paper = '#f5efe4';
const deep = '#ebe3d4';
const ink = '#1c1b20';
const red = '#d9442a';
const pencil = '#b8321a';

// Text as outlines: letterSpacing is in em, like CSS.
const text = (font, str, x, y, size, fill, letterSpacing = 0) =>
  `<path d="${font.getPath(str, x, y, size, { letterSpacing }).toPathData(1)}" fill="${fill}"/>`;
const measure = (font, str, size, letterSpacing = 0) => font.getAdvanceWidth(str, size, { letterSpacing });

// Ink rings for the right-hand plate.
function ring(cx, cy, r, wobble, phase) {
  const pts = [];
  for (let i = 0; i < 48; i++) {
    const t = (i / 48) * Math.PI * 2;
    const rr = r * (1 + wobble * Math.sin(2 * t + phase) + wobble * 0.5 * Math.sin(3 * t + phase * 1.7));
    pts.push([cx + Math.cos(t) * rr, cy + Math.sin(t) * rr]);
  }
  return 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z';
}
const rings = Array.from({ length: 10 }, (_, i) => ring(955 + i * 2.5, 318 + i * 1.2, 26 + i * 22, 0.03 + i * 0.006, i * 0.7))
  .map((d, i) => `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${i % 4 === 0 ? 5 : 2.4}"/>`)
  .join('');

const left = 64;
const measureW = 636 - left;

// Kicker line, shrunk if a long volume name would run past the rule.
const kicker = `${volume.toUpperCase()} · ESSAYS · LETTERS · PODCAST`;
const kickerSize = Math.min(19, (19 * measureW) / measure(sans, kicker, 19, 0.15));

// Wordmark: as large as fits the column, then the vermilion full stop.
const wordTrack = -0.03;
const nameSize = Math.min(150, (measureW / measure(display, `${name}.`, 100, wordTrack)) * 100);
const nameW = measure(display, name, nameSize, wordTrack);

// Tagline wrapped to the column width.
const tagSize = 32;
const lines = [];
for (const word of tagline.split(' ')) {
  const last = lines.at(-1);
  if (last && measure(italic, `${last} ${word}`, tagSize) <= measureW) lines[lines.length - 1] = `${last} ${word}`;
  else lines.push(word);
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${paper}"/>
  <rect x="700" y="0" width="500" height="${H}" fill="${deep}"/>
  <circle cx="1030" cy="262" r="128" fill="${red}"/>
  ${rings}
  <line x1="${left}" y1="92" x2="636" y2="92" stroke="${ink}" stroke-width="1.5"/>
  ${text(sans, kicker, left, 76, kickerSize, pencil, 0.15)}
  ${text(display, name, left - 4, 392, nameSize, ink, wordTrack)}
  ${text(display, '.', left - 4 + nameW, 392, nameSize, red)}
  <line x1="${left}" y1="430" x2="636" y2="430" stroke="${ink}" stroke-width="4"/>
  <line x1="${left}" y1="438" x2="636" y2="438" stroke="${ink}" stroke-width="1.5"/>
  ${lines.map((l, i) => text(italic, l, left, 492 + i * 40, tagSize, ink)).join('')}
</svg>`;

const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
writeFileSync(new URL('public/og.png', root), png);
console.log(`public/og.png written (${Math.round(png.length / 1024)} KB)`);
