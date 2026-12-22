// Builds public/og.png (1200x630 share image) using outline paths only.
// Run after editing name or tagline in src/site.config.ts:  npm run og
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

const displayBold = load('@fontsource/space-grotesk/files/space-grotesk-latin-600-normal.woff');
const displayMed = load('@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff');
const mono = load('@fontsource/fira-code/files/fira-code-latin-500-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const { name, tagline, latestVersion, binarySize } = site;

// Split tagline sequentially onto two balanced lines
const words = tagline.split(/\s+/);
let line1 = '';
let line2 = '';
for (const w of words) {
  if (!line2 && (line1 + ' ' + w).trim().length <= Math.ceil(tagline.length * 0.58)) {
    line1 = (line1 + ' ' + w).trim();
  } else {
    line2 = (line2 + ' ' + w).trim();
  }
}
if (line2 && !/[.!?]$/.test(line2)) line2 += '.';

const maxW = 1200 - 152;
const baseSize = 68;
const measured = Math.max(width(displayBold, line1, baseSize, -1.8), width(displayBold, line2, baseSize, -1.8), 1);
const size = Math.min(baseSize, Math.floor((baseSize * maxW) / measured));
const track = (-1.8 * size) / baseSize;

const gridLines = Array.from({ length: 11 }, (_, i) => {
  const x = 148 + i * 95;
  return `<line x1="${x}" y1="44" x2="${x}" y2="586" stroke="#26322D" stroke-opacity="0.32" stroke-dasharray="2 6"/>`;
}).join('');

const tick = (cx, cy) =>
  `<g stroke="#3CE08D" stroke-width="1.2" stroke-opacity="0.75"><line x1="${cx - 6}" y1="${cy}" x2="${cx + 6}" y2="${cy}"/><line x1="${cx}" y1="${cy - 6}" x2="${cx}" y2="${cy + 6}"/></g>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="chassis" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#101614"/>
      <stop offset="1" stop-color="#0A0D0C"/>
    </linearGradient>
    <radialGradient id="mintGlow" cx="0.82" cy="0.75" r="0.55">
      <stop offset="0" stop-color="#3CE08D" stop-opacity="0.16"/>
      <stop offset="1" stop-color="#3CE08D" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#chassis)"/>
  <rect width="1200" height="630" fill="url(#mintGlow)"/>

  <!-- Machined outer chassis frame -->
  <rect x="36" y="36" width="1128" height="558" fill="none" stroke="#26322D" stroke-width="1.5"/>
  <rect x="44" y="44" width="1112" height="542" fill="none" stroke="#19211E" stroke-width="1"/>
  ${gridLines}
  ${tick(36, 36)}
  ${tick(1164, 36)}
  ${tick(36, 594)}
  ${tick(1164, 594)}

  <!-- Top telemetry header bar -->
  <rect x="44" y="44" width="1112" height="52" fill="#111715"/>
  <line x1="44" y1="96" x2="1156" y2="96" stroke="#26322D" stroke-width="1"/>
  <circle cx="72" cy="70" r="4.5" fill="#3CE08D"/>
  ${text(mono, `${name.toUpperCase()} // v${latestVersion} · ZERO-DEP STATIC BINARY (${binarySize})`, 90, 76, 15, '#92A39A', 0.8)}
  ${text(mono, '[40.8 MS COLD SEAL · 45X]', 892, 76, 15, '#3CE08D', 0.6)}

  <!-- Brand anvil badge & name -->
  <g transform="translate(76 138)">
    <rect width="38" height="38" rx="4" fill="#19211E" stroke="#26322D"/>
    <path d="M7 13H28L31 16.5H22V22L26.5 26.5H11.5L16 22V16.5H9.5L7 13Z" fill="#ECF2EE"/>
    <rect x="10" y="28.5" width="18" height="2.2" fill="#3CE08D"/>
  </g>
  ${text(displayMed, name, 128, 168, 30, '#ECF2EE', -0.5)}

  <!-- Display headline -->
  ${text(displayBold, line1, 76, 266, size, '#ECF2EE', track)}
  ${text(displayBold, line2, 76, 266 + Math.round(size * 1.16), size, '#3CE08D', track)}

  <!-- Bottom flamegraph telemetry bay -->
  <rect x="76" y="412" width="1048" height="142" fill="#111715" stroke="#26322D" stroke-width="1"/>
  <line x1="76" y1="448" x2="1124" y2="448" stroke="#26322D" stroke-width="1"/>
  ${text(mono, '$ anvil build --minify --verify', 96, 435, 15, '#ECF2EE', 0.3)}
  ${text(mono, 'RSS 11.4 MB · 8 THREADS · SHA-256 VERIFIED', 720, 435, 13, '#92A39A', 0.5)}

  <!-- Four flamegraph phase bars -->
  <g transform="translate(96 466)">
    <rect x="0" y="0" width="142" height="34" fill="#19211E" stroke="#3CE08D" stroke-width="1"/>
    ${text(mono, 'parse 5.8ms', 12, 22, 13, '#3CE08D', 0)}

    <rect x="150" y="0" width="204" height="34" fill="#19211E" stroke="#3CE08D" stroke-width="1"/>
    ${text(mono, 'resolve graph 8.2ms', 164, 22, 13, '#ECF2EE', 0)}

    <rect x="362" y="0" width="298" height="34" fill="#231B12" stroke="#F5A345" stroke-width="1"/>
    ${text(mono, 'minify CSS/JS 12.1ms', 378, 22, 13, '#F5A345', 0)}

    <rect x="668" y="0" width="340" height="34" fill="#0E2419" stroke="#3CE08D" stroke-width="1.2"/>
    ${text(mono, 'seal Ed25519 digest 14.7ms', 684, 22, 13, '#3CE08D', 0)}
  </g>

  ${text(mono, 'TOTAL 40.8 MS  (VS 1,840 MS LEGACY BUNDLER BASELINE)  //  MIT CORE + PRO LICENSE', 96, 534, 13, '#92A39A', 0.6)}
</svg>`;

writeFileSync(join(root, 'scripts/og.svg'), svg);
const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
