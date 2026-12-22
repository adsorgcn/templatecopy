// Generates public/og.png (1200x630 share card) using outline paths from the
// template's own local Sora and JetBrains Mono fonts — zero OS font dependence.
// Re-run whenever site.name or site.tagline changes: `npm run og`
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

const soraBold = loadFont('@fontsource/sora/files/sora-latin-600-normal.woff');
const soraMed = loadFont('@fontsource/sora/files/sora-latin-400-normal.woff');
const mono = loadFont('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff');

const textPath = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const advance = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const { name, tagline } = site;
const words = tagline.split(' ');
const lines = [];
let cur = '';
for (const w of words) {
  const test = cur ? `${cur} ${w}` : w;
  if (advance(soraBold, test, 46, -1.1) > 640 && cur) {
    lines.push(cur);
    cur = w;
  } else {
    cur = test;
  }
}
if (cur) lines.push(cur);
const displayLines = lines.slice(0, 3);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="solarCone" x1="1" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F5C344" stop-opacity="0.52"/>
      <stop offset="0.6" stop-color="#F5C344" stop-opacity="0.16"/>
      <stop offset="1" stop-color="#F5C344" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <!-- Architectural limestone survey sheet -->
  <rect width="1200" height="630" fill="#F4F3EE"/>
  <rect x="36" y="36" width="1128" height="558" fill="#F4F3EE" stroke="#131413" stroke-width="2"/>
  <line x1="36" y1="104" x2="1164" y2="104" stroke="#131413" stroke-width="1.5"/>
  <line x1="744" y1="104" x2="744" y2="526" stroke="#D3D0C6" stroke-width="1.5"/>
  <line x1="36" y1="526" x2="1164" y2="526" stroke="#131413" stroke-width="1.5"/>

  <!-- Top survey masthead bar -->
  <rect x="64" y="58" width="14" height="24" fill="#1A43B5"/>
  ${textPath(mono, 'SHEET 01 / ARCHITECTURAL PROPERTY LEDGER', 92, 76, 15, '#131413', 1.2)}
  ${textPath(mono, 'AZIMUTH 215 SW  |  SCALE 1:100', 810, 76, 15, '#525550', 1.1)}

  <!-- Left editorial headline block -->
  ${textPath(mono, name.toUpperCase(), 68, 166, 18, '#1A43B5', 2.4)}
  ${displayLines
    .map((line, i) => textPath(soraBold, line, 68, 240 + i * 62, 46, '#131413', -1.1))
    .join('\n  ')}
  ${textPath(soraMed, 'Measured m2  ·  Sun-path compass  ·  District $/m2 benchmarks', 68, 466, 20, '#525550', -0.2)}

  <!-- Right architectural floorplan & sun-path compass diagram -->
  <rect x="772" y="132" width="364" height="366" fill="#E8E6DF" stroke="#D3D0C6" stroke-width="1"/>
  <!-- Compass arc -->
  <path d="M 812 315 A 142 142 0 0 1 1096 315" fill="none" stroke="#1A43B5" stroke-width="1.5" stroke-dasharray="4 4"/>
  <!-- Daylight cone projecting through southwest window bays -->
  <polygon points="1074,230 830,275 830,432 1035,456 1074,380" fill="url(#solarCone)"/>
  <!-- Floorplan walls -->
  <rect x="830" y="198" width="216" height="236" fill="none" stroke="#131413" stroke-width="3.5"/>
  <line x1="830" y1="312" x2="964" y2="312" stroke="#131413" stroke-width="2.5"/>
  <line x1="946" y1="198" x2="946" y2="312" stroke="#131413" stroke-width="2.5"/>
  <!-- Glazed window bays on East/South wall -->
  <rect x="1042" y="226" width="8" height="62" fill="#FAF9F5" stroke="#1A43B5" stroke-width="2"/>
  <rect x="1042" y="330" width="8" height="72" fill="#FAF9F5" stroke="#1A43B5" stroke-width="2"/>
  <!-- Sun orb on compass ring -->
  <line x1="1096" y1="242" x2="1046" y2="262" stroke="#1A43B5" stroke-width="1.5"/>
  <circle cx="1096" cy="242" r="10" fill="#F5C344" stroke="#131413" stroke-width="2"/>
  <!-- Dimension ticks -->
  <line x1="830" y1="458" x2="1046" y2="458" stroke="#1A43B5" stroke-width="1.2"/>
  <line x1="830" y1="452" x2="830" y2="464" stroke="#1A43B5" stroke-width="1.2"/>
  <line x1="1046" y1="452" x2="1046" y2="464" stroke="#1A43B5" stroke-width="1.2"/>
  ${textPath(mono, '11.40 m  |  128 m2  |  $8,980/m2', 834, 480, 12, '#1A43B5', 0.6)}

  <!-- Bottom specification ledger row -->
  ${textPath(mono, 'LOT-01 .. LOT-09', 68, 566, 16, '#131413', 1)}
  ${textPath(mono, 'CANAL QUARTER  ·  LINDEN HILL  ·  FOUNDRY WHARF  ·  OLD OBSERVATORY', 360, 566, 15, '#525550', 0.9)}
</svg>`;

const out = join(root, 'public', 'og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
