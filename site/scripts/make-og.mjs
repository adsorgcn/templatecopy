// Draws the share image (public/og.png, 1200×630) and the touch icon
// (public/apple-touch-icon.png) from code. Run after changing the headline or
// the package name in src/data/cli.ts:  npm run og
// Text is turned into outlines with the site's own fonts (static @fontsource
// cuts, read by opentype.js 1.3.4), so the image is the same on every machine.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';
import opentype from 'opentype.js';
import { cmd, COPY_CREATE } from '../src/data/cli.ts';
import { site } from '../src/site.config.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const repo = join(root, '..');
const index = JSON.parse(readFileSync(join(repo, 'templates.json'), 'utf8'));
const load = (file) => {
  const buf = readFileSync(join(root, 'node_modules', file));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};
const display = load('@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-800-normal.woff');
const brandFont = load('@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-600-normal.woff');
const mono = load('@fontsource/sometype-mono/files/sometype-mono-latin-400-normal.woff');
const monoBold = load('@fontsource/sometype-mono/files/sometype-mono-latin-700-normal.woff');

const C = { carbon: '#0F0F16', raised: '#16161F', raised2: '#121219', line: '#3B3B4B', line3: '#6E6C83', sheen: '#1C1C35', sheet: '#EFEDF4', dim: '#ADAABD', faint: '#918EA3', canary: '#F1E4A0', ink: '#4A4636' };
const text = (font, str, x, y, size, fill, extra = '') => `<path d="${font.getPath(str, x, y, size).toPathData(1)}" fill="${fill}" ${extra}/>`;
const width = (font, str, size) => font.getAdvanceWidth(str, size);
const tracked = (font, str, x, y, size, fill, track) => {
  let out = '';
  for (const ch of str) {
    out += text(font, ch, x, y, size, fill);
    x += width(font, ch, size) + track;
  }
  return out;
};

// used-carbon ghosts: mirrored commands
const names = ['my-site', 'launch', 'field-notes', 'night-school', 'docs', 'studio-shop'];
const ghosts = index
  .slice(0, 6)
  .map((t, i) => {
    const s = i % 2 ? cmd.npx(t.name, names[i]) : cmd.create(t.name, names[i]);
    const y = 120 + i * 92;
    const x = [560, 40, 640, 200, 700, 120][i];
    return `<g transform="translate(${x + width(mono, s, 28)} 0) scale(-1 1)">${text(mono, s, 0, y, 28, C.sheen)}</g>`;
  })
  .join('');

// the canary strip with its perforated edge
const holes = Array.from({ length: Math.ceil(1200 / 11) + 1 }, (_, i) => `<circle cx="${i * 11 + 5.5}" cy="42" r="2.3" fill="${C.carbon}"/>`).join('');
const ribbon = `<rect width="1200" height="42" fill="${C.canary}"/>${holes}
  <rect x="64.5" y="15.5" width="9" height="12" rx="1" fill="none" stroke="${C.carbon}" stroke-width="1.5"/>
  ${tracked(monoBold, 'DEVELOPER COPY', 82, 26.5, 12, C.carbon, 1.4)}
  ${tracked(mono, 'QUICK START FOR DEVELOPERS AND AI AGENTS', 222, 26.5, 12, C.ink, 1.4)}`;
const mainUrl = 'templatecopy.com';
const ribbonRight = (() => {
  const a = 'Browse all templates on ';
  const wa = width(brandFont, a, 16);
  const wb = width(brandFont, mainUrl, 16);
  const x = 1136 - wa - wb;
  return text(brandFont, a, x, 27, 16, C.carbon) + text(brandFont, mainUrl, x + wa, 27, 16, C.carbon) + `<rect x="${x + wa}" y="30" width="${wb}" height="1.5" fill="${C.carbon}"/>`;
})();

const mark = (s, x, y) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="10.5" y="2.5" width="18" height="23" rx="1.5" fill="${C.canary}"/>
    <rect x="3.5" y="6.5" width="18" height="23" rx="1.5" fill="${C.carbon}" stroke="${C.sheet}" stroke-width="1.6"/>
    <path d="M7.5 13.5h10M7.5 17.5h10M7.5 21.5h6" stroke="${C.sheet}" stroke-width="1.6" stroke-linecap="round"/>
  </g>`;

// brand line with the edition chip
const brandW = width(brandFont, 'Template Copy', 28);
const chipX = 112 + brandW + 16;
const chipLabel = 'DEV COPY';
const chipW = width(mono, chipLabel, 12) + 7 * 1.2 + 18;
const brand = `${mark(1.4, 60, 78)}
  ${text(brandFont, 'Template Copy', 112, 112, 28, C.sheet)}
  <rect x="${chipX}" y="93.5" width="${chipW}" height="22" rx="3" fill="none" stroke="${C.canary}" stroke-opacity=".55"/>
  ${tracked(mono, chipLabel, chipX + 9, 109, 12, C.canary, 1.2)}`;

// headline, fitted to the left column
const lines = [
  ['One line to copy.', C.sheet],
  ['One book for', C.dim],
  ['the agent.', C.dim],
];
const maxW = 560;
let size = 84;
while (Math.max(...lines.map(([l]) => width(display, l, size))) > maxW) size -= 1;
const lh = size * 0.98;
const x0 = 64;
const y0 = 160 + size * 0.8;
const head = lines
  .map(([l, fill], i) => text(display, l, x0 + size * 0.045, y0 + i * lh + size * 0.06, size, '#1B1B31') + text(display, l, x0, y0 + i * lh, size, fill))
  .join('');

// the command
const shelf = index.find((t) => t.name === 'shelf') ?? index[0];
const cmdY = 560;
const cmdA = `${COPY_CREATE} `;
let cmdSize = 21;
while (width(mono, `$ ${cmdA}${shelf.name} my-site`, cmdSize) > 540) cmdSize -= 0.5;
const command = `<rect x="${x0}" y="${cmdY - 34}" width="572" height="52" rx="5" fill="${C.raised}" stroke="${C.line}"/>
  ${text(mono, '$', x0 + 18, cmdY, cmdSize, C.faint)}
  ${text(mono, cmdA, x0 + 40, cmdY, cmdSize, C.sheet)}
  ${text(mono, `${shelf.name} my-site`, x0 + 40 + width(mono, cmdA, cmdSize), cmdY, cmdSize, C.canary)}`;

// the terminal card: what the CLI prints after that command
const SKIP = new Set(['node_modules', 'dist', '.astro', '.wrangler', '.DS_Store']);
const count = (dir) => readdirSync(dir).reduce((n, f) => (SKIP.has(f) || f.startsWith('.tmp') ? n : n + (statSync(join(dir, f)).isDirectory() ? count(join(dir, f)) : 1)), 0);
const files = count(join(repo, shelf.path));
const tx = 680;
const ty = 168;
const tw = 456;
const th = 320;
const ts = 13.5;
const tl = [
  [[`$ `, C.faint], [`${COPY_CREATE} `, C.sheet], [`${shelf.name} my-site`, C.canary]],
  [[`Copied ${shelf.title} (${shelf.kind.en})`, C.dim]],
  [['to /home/you/', C.dim], ['my-site', C.canary], [`  [${files} files]`, C.dim]],
  [],
  [['Next:', C.dim]],
  [['  cd ', C.dim], ['my-site', C.canary]],
  [['  npm install', C.dim]],
  [['  npm run dev', C.dim]],
  [],
  [['Then hand AGENTS.md in that folder', C.dim]],
  [['to your AI and tell it what site you want.', C.dim]],
];
let cardLines = '';
tl.forEach((parts, i) => {
  let x = tx + 22;
  const y = ty + 78 + i * 22.5;
  for (const [s, fill] of parts) {
    cardLines += text(mono, s, x, y, ts, fill);
    x += width(mono, s, ts);
  }
});
const card = `<rect x="${tx}" y="${ty + 14}" width="${tw}" height="${th}" rx="9" fill="#000" opacity=".5" filter="url(#soft)"/>
  <rect x="${tx + 0.5}" y="${ty + 0.5}" width="${tw - 1}" height="${th - 1}" rx="8" fill="${C.raised2}" stroke="${C.line}"/>
  <path d="M${tx + 0.5} ${ty + 8.5} a8 8 0 0 1 8 -8 h${tw - 17} a8 8 0 0 1 8 8 v32.5 h-${tw - 1} z" fill="${C.raised}"/>
  <line x1="${tx}" y1="${ty + 41}" x2="${tx + tw}" y2="${ty + 41}" stroke="${C.line}" stroke-dasharray="3 3"/>
  <circle cx="${tx + 22}" cy="${ty + 21}" r="4.2" fill="${C.line3}"/>
  <circle cx="${tx + 36}" cy="${ty + 21}" r="4" fill="none" stroke="${C.line3}"/>
  <circle cx="${tx + 50}" cy="${ty + 21}" r="4" fill="none" stroke="${C.line3}"/>
  ${tracked(mono, 'TERMINAL', tx + 68, ty + 25.5, 11, C.faint, 1.3)}
  ${cardLines}`;

const host = new URL(site.url).host + new URL(site.url).pathname;
const footer = text(mono, host, 1136 - width(mono, host, 18), cmdY - 2, 18, C.dim);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><filter id="soft" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur stdDeviation="18"/></filter></defs>
  <rect width="1200" height="630" fill="${C.carbon}"/>
  ${ghosts}
  ${ribbon}
  ${ribbonRight}
  ${brand}
  ${head}
  ${card}
  ${command}
  ${footer}
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(join(root, 'public/og.png'));

const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <rect width="180" height="180" fill="${C.carbon}"/>
  ${mark(4.4, 20, 18)}
</svg>`;
await sharp(Buffer.from(icon)).png({ compressionLevel: 9 }).toFile(join(root, 'public/apple-touch-icon.png'));
console.log('wrote public/og.png and public/apple-touch-icon.png');
