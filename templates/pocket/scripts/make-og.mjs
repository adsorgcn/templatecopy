// Builds public/og.png (1200×630 share card) using outline paths only.
// Run after editing name, tagline or release version in src/site.config.ts: npm run og
// Uses static @fontsource/bricolage-grotesque and @fontsource/jetbrains-mono via opentype.js + sharp.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';
import opentype from 'opentype.js';
import { site } from '../src/site.config.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const loadFont = (relPath) => {
  const buf = readFileSync(join(root, 'node_modules', relPath));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};

const displayBold = loadFont('@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-700-normal.woff');
const displayMed = loadFont('@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-500-normal.woff');
const monoMed = loadFont('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff');

const textPath = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const measure = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

function wrapLines(font, text, maxPx, size, spacingPx = 0) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const candidate = cur ? `${cur} ${w}` : w;
    if (cur && measure(font, candidate, size, spacingPx) > maxPx) {
      lines.push(cur);
      cur = w;
    } else {
      cur = candidate;
    }
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 3);
}

const headlineLines = wrapLines(displayBold, site.tagline, 610, 56, -1.6);

// 24 precision ticks around the OLED dial on the right hardware bezel
const ticks = Array.from({ length: 24 }, (_, i) => {
  const angle = (i * 15 - 90) * (Math.PI / 180);
  const r1 = i % 6 === 0 ? 96 : 102;
  const r2 = 110;
  const cx = 935;
  const cy = 315;
  const x1 = (cx + Math.cos(angle) * r1).toFixed(1);
  const y1 = (cy + Math.sin(angle) * r1).toFixed(1);
  const x2 = (cx + Math.cos(angle) * r2).toFixed(1);
  const y2 = (cy + Math.sin(angle) * r2).toFixed(1);
  const active = i <= 16;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${active ? '#FF8748' : '#2B303B'}" stroke-width="${i % 6 === 0 ? 2.5 : 1.5}" stroke-linecap="round"/>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F6F6F3"/>
  <rect x="36" y="36" width="1128" height="558" rx="36" fill="#EAEAE4" stroke="#D8D8CF" stroke-width="2"/>

  <!-- Left brand & headline column -->
  <g transform="translate(88, 92)">
    <rect x="0" y="0" width="44" height="44" rx="12" fill="#24262B"/>
    <rect x="4" y="4" width="36" height="36" rx="9" fill="#111317"/>
    <circle cx="22" cy="22" r="11" fill="none" stroke="#2B303B" stroke-width="3"/>
    <path d="M22 11 A11 11 0 1 1 12.5 27.5" fill="none" stroke="#FF8748" stroke-width="3" stroke-linecap="round"/>
    <circle cx="22" cy="22" r="2.2" fill="#FF8748"/>
  </g>
  ${textPath(displayBold, site.name, 146, 124, 32, '#111317', -0.8)}
  ${textPath(monoMed, `V${site.release.version} · LOCAL-FIRST · PLAIN .MD`, 88, 184, 15, '#A83A0C', 1.4)}

  ${headlineLines
    .map((line, idx) => textPath(displayBold, line, 88, 262 + idx * 66, 56, '#111317', -1.6))
    .join('\n  ')}

  <line x1="88" y1="484" x2="680" y2="484" stroke="#D8D8CF" stroke-width="1.5"/>
  ${textPath(displayMed, 'Handset  ·  Pocket Slate  ·  Desktop (arm64 / x64)', 88, 526, 21, '#525660', -0.2)}
  ${textPath(monoMed, 'OFFLINE BY DEFAULT  ·  SHA-256 SIGNED  ·  ZERO TELEMETRY', 88, 558, 13, '#525660', 1.1)}

  <!-- Right hardware anodized bezel & coded OLED dial -->
  <rect x="748" y="76" width="374" height="478" rx="40" fill="#24262B" stroke="#111317" stroke-width="2"/>
  <rect x="762" y="90" width="346" height="450" rx="30" fill="#111317"/>
  <rect x="895" y="106" width="80" height="6" rx="3" fill="#24262B"/>

  ${textPath(monoMed, 'FOCUS DIAL · 2026-12-22.MD', 935 - measure(monoMed, 'FOCUS DIAL · 2026-12-22.MD', 13, 1.1) / 2, 152, 13, '#9BA1AE', 1.1)}
  <circle cx="935" cy="315" r="126" fill="#1A1D24" stroke="#2B303B" stroke-width="1.5"/>
  <circle cx="935" cy="315" r="82" fill="none" stroke="#2B303B" stroke-width="6"/>
  <path d="M935 233 A82 82 0 1 1 864 356" fill="none" stroke="#FF8748" stroke-width="6" stroke-linecap="round"/>
  ${ticks}
  ${textPath(monoMed, '24:15', 935 - measure(monoMed, '24:15', 44, -1) / 2, 327, 44, '#F3F4F6', -1)}
  ${textPath(monoMed, 'ANCHOR · ACTIVE', 935 - measure(monoMed, 'ANCHOR · ACTIVE', 12, 1.1) / 2, 358, 12, '#5CE0A0', 1.1)}

  <rect x="790" y="468" width="290" height="44" rx="12" fill="#1A1D24" stroke="#2B303B" stroke-width="1"/>
  <circle cx="812" cy="490" r="4.5" fill="#FF8748"/>
  ${textPath(monoMed, '15M  [25M]  45M  ·  UTF-8', 828, 495, 12.5, '#F3F4F6', 0.5)}
</svg>`;

writeFileSync(join(root, 'scripts/og.svg'), svg);
const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
