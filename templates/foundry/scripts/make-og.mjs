// Builds public/og.png (1200×630 share card) using vector glyph outlines only.
// Run after editing name, tagline or edition in src/site.config.ts: npm run og
// Uses static @fontsource/fraunces and @fontsource/jetbrains-mono via opentype.js + sharp.
import { readFileSync } from 'node:fs';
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

const serifBold = loadFont('@fontsource/fraunces/files/fraunces-latin-700-normal.woff');
const serifItalic = loadFont('@fontsource/fraunces/files/fraunces-latin-400-italic.woff');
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

const taglineLines = wrapLines(serifBold, site.tagline, 610, 48, -1.1);

// Giant specimen glyph 'A' converted directly from Fraunces 700 with metric guides & Bezier nodes
const specimenGlyph = serifBold.getPath('A', 782, 462, 370).toPathData(2);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F6F2E9"/>
  <rect x="32" y="32" width="1136" height="566" rx="8" fill="#FAF7F0" stroke="#D4CBBA" stroke-width="2"/>

  <!-- Left broadsheet editorial column -->
  <g transform="translate(78, 76)">
    <rect width="46" height="46" rx="7" fill="#141413"/>
    <path d="M13 35V11M13 24L30 11M20 19L33 35" stroke="#F6F2E9" stroke-width="3.8" stroke-linecap="square"/>
    <rect x="27.5" y="8.5" width="5" height="5" fill="#FAF7F0" stroke="#1D4ED8" stroke-width="1.5"/>
    <circle cx="35" cy="11" r="2.3" fill="#B82E18"/>
  </g>
  ${textPath(serifBold, site.name, 140, 110, 36, '#141413', -0.8)}
  ${textPath(monoMed, `${site.edition.issue.toUpperCase()}  ·  PERPETUAL EULA`, 78, 166, 14, '#B82E18', 1.2)}

  ${taglineLines
    .map((line, idx) => textPath(serifBold, line, 78, 240 + idx * 58, 48, '#141413', -1.1))
    .join('\n  ')}

  <line x1="78" y1="456" x2="684" y2="456" stroke="#D4CBBA" stroke-width="1.5"/>
  ${textPath(serifItalic, 'Self-hosted .woff2, 24px keyline .svg & static UI templates.', 78, 498, 23, '#57524A', 0)}
  ${textPath(monoMed, '1000 UPM  ·  ZERO TELEMETRY  ·  ONE-TIME SEAT LICENSE', 78, 540, 13.5, '#57524A', 1.1)}

  <!-- Right Bezier glyph specimen plate -->
  <rect x="724" y="68" width="408" height="494" rx="6" fill="#ECE5D7" stroke="#D4CBBA" stroke-width="1.5"/>
  <!-- Metric lines: Cap-height, X-height, Baseline, Descender -->
  <line x1="724" y1="211" x2="1132" y2="211" stroke="#1D4ED8" stroke-width="1.2" stroke-dasharray="5 4"/>
  <line x1="724" y1="296" x2="1132" y2="296" stroke="#1D4ED8" stroke-width="1.2" stroke-dasharray="5 4"/>
  <line x1="724" y1="462" x2="1132" y2="462" stroke="#B82E18" stroke-width="1.6"/>
  <line x1="724" y1="514" x2="1132" y2="514" stroke="#948A78" stroke-width="1" stroke-dasharray="3 3"/>

  ${textPath(monoMed, 'CAP 740', 1054, 204, 11, '#1D4ED8', 0.6)}
  ${textPath(monoMed, 'X-HT 520', 1046, 289, 11, '#1D4ED8', 0.6)}
  ${textPath(monoMed, 'BASE 0', 1062, 455, 11, '#B82E18', 0.6)}

  <!-- Specimen 'A' glyph outline -->
  <path d="${specimenGlyph}" fill="#141413"/>

  <!-- Decorative Bezier anchor handles & on-curve square nodes -->
  <line x1="870" y1="211" x2="1002" y2="211" stroke="#1D4ED8" stroke-width="1.6"/>
  <circle cx="870" cy="211" r="4.5" fill="#B82E18"/>
  <circle cx="1002" cy="211" r="4.5" fill="#B82E18"/>
  <rect x="931" y="206" width="10" height="10" fill="#FAF7F0" stroke="#1D4ED8" stroke-width="2"/>

  <line x1="766" y1="462" x2="844" y2="462" stroke="#1D4ED8" stroke-width="1.5"/>
  <circle cx="766" cy="462" r="4" fill="#B82E18"/>
  <rect x="800" y="457" width="10" height="10" fill="#FAF7F0" stroke="#1D4ED8" stroke-width="2"/>
  <rect x="1020" y="457" width="10" height="10" fill="#FAF7F0" stroke="#1D4ED8" stroke-width="2"/>

  ${textPath(monoMed, 'U+0041 · LATIN CAPITAL A · OPSZ 144', 748, 102, 12, '#57524A', 0.8)}
  ${textPath(monoMed, 'ADV 684U · WOFF2 38 KB', 748, 542, 12, '#141413', 0.8)}
</svg>`;

const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
