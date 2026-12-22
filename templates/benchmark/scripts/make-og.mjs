// Builds public/og.png (1200×630 share card) from a metrology calibration SVG.
// Run after changing site.name or site.tagline in src/site.config.ts: npm run og
// All text is converted to vector outline <path> elements using opentype.js and
// static @fontsource/outfit + @fontsource/fira-code fonts so rendering is deterministic.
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

const displayBold = load('@fontsource/outfit/files/outfit-latin-700-normal.woff');
const displayMed = load('@fontsource/outfit/files/outfit-latin-500-normal.woff');
const monoMed = load('@fontsource/fira-code/files/fira-code-latin-500-normal.woff');

const textPath = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const advanceWidth = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const { name, tagline, harness } = site;

// Wrap tagline cleanly across two balanced lines
const words = tagline.split(/\s+/);
let line1 = '';
let line2 = '';
for (const w of words) {
  if ((line1 + ' ' + w).trim().length <= Math.ceil(tagline.length * 0.54) && !line2) {
    line1 = (line1 + ' ' + w).trim();
  } else {
    line2 = (line2 + ' ' + w).trim();
  }
}

const maxTextW = 640;
const baseSize = 50;
const fitSize = Math.min(
  baseSize,
  Math.floor(
    (baseSize * maxTextW) /
      Math.max(advanceWidth(displayBold, line1, baseSize, -1), advanceWidth(displayBold, line2 || ' ', baseSize, -1), 1),
  ),
);

// Grid lines for metrology calibration background
const vGrid = Array.from({ length: 19 }, (_, i) => {
  const x = 60 + i * 60;
  return `<line x1="${x}" y1="48" x2="${x}" y2="582" stroke="#CBD2DC" stroke-width="1" stroke-opacity="0.55"/>`;
}).join('');
const hGrid = Array.from({ length: 9 }, (_, i) => {
  const y = 90 + i * 60;
  return `<line x1="60" y1="${y}" x2="1140" y2="${y}" stroke="#CBD2DC" stroke-width="1" stroke-opacity="0.55"/>`;
}).join('');

// Right-side Pareto Frontier telemetry plot (x: 750..1100, y: 140..470)
const paretoNodes = [
  { x: 782, y: 200, ci: 26, label: 'BOREAL', pareto: true },
  { x: 836, y: 286, ci: 20, label: 'STRATA', pareto: true },
  { x: 904, y: 358, ci: 16, label: 'VOLT #1', pareto: true, top: true },
  { x: 980, y: 404, ci: 14, label: 'KESTREL', pareto: true },
  { x: 1068, y: 438, ci: 12, label: 'HELIX', pareto: true },
  { x: 892, y: 232, ci: 28, label: '', pareto: false },
  { x: 966, y: 274, ci: 22, label: '', pareto: false },
  { x: 1034, y: 318, ci: 24, label: '', pareto: false },
];

const frontierPoly = paretoNodes
  .filter((n) => n.pareto)
  .map((n) => `${n.x},${n.y}`)
  .join(' ');

const nodesSvg = paretoNodes
  .map((n) => {
    const whisker = `<line x1="${n.x - n.ci}" y1="${n.y}" x2="${n.x + n.ci}" y2="${n.y}" stroke="${n.pareto ? '#06684A' : '#4A5464'}" stroke-width="1.5"/><line x1="${n.x - n.ci}" y1="${n.y - 4}" x2="${n.x - n.ci}" y2="${n.y + 4}" stroke="${n.pareto ? '#06684A' : '#4A5464'}" stroke-width="1.5"/><line x1="${n.x + n.ci}" y1="${n.y - 4}" x2="${n.x + n.ci}" y2="${n.y + 4}" stroke="${n.pareto ? '#06684A' : '#4A5464'}" stroke-width="1.5"/>`;
    const dot = n.top
      ? `<circle cx="${n.x}" cy="${n.y}" r="13" fill="#06684A" fill-opacity="0.16" stroke="#06684A" stroke-width="1.5"/><circle cx="${n.x}" cy="${n.y}" r="6" fill="#06684A"/>`
      : n.pareto
        ? `<circle cx="${n.x}" cy="${n.y}" r="5.5" fill="#06684A" stroke="#F4F5F7" stroke-width="1.5"/>`
        : `<circle cx="${n.x}" cy="${n.y}" r="4.5" fill="#4A5464" fill-opacity="0.65"/>`;
    const tag = n.label ? textPath(monoMed, n.label, n.x + 10, n.y - 10, 11, n.top ? '#06684A' : '#10151D', 0.4) : '';
    return whisker + dot + tag;
  })
  .join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F4F5F7"/>
  ${vGrid}
  ${hGrid}
  <rect x="48" y="48" width="1104" height="534" rx="12" fill="none" stroke="#10151D" stroke-width="2"/>
  <rect x="48" y="48" width="1104" height="52" fill="#10151D"/>
  <circle cx="80" cy="74" r="6" fill="#34D399"/>
  ${textPath(monoMed, `${name.toUpperCase()} METROLOGY SHEET // ${harness.cycle.toUpperCase()} // HARNESS ${harness.version}`, 102, 80, 15, '#F4F5F7', 1)}
  ${textPath(monoMed, `${harness.runsPerPoint} RUNS/PT · ${harness.confidenceLevel}`, 920, 80, 14, '#CBD2DC', 0.6)}

  <!-- Left Editorial Column -->
  <rect x="84" y="140" width="194" height="30" rx="4" fill="#E7EBF0" stroke="#CBD2DC"/>
  ${textPath(monoMed, 'PARETO VERIFIED LAB', 98, 160, 13, '#06684A', 0.8)}

  ${textPath(displayBold, name, 84, 232, 56, '#10151D', -1.2)}
  ${textPath(displayMed, line1, 84, 304, fitSize, '#10151D', -0.8)}
  ${line2 ? textPath(displayMed, line2, 84, 304 + Math.round(fitSize * 1.2), fitSize, '#4A5464', -0.8) : ''}

  <!-- Metric Readout Strip -->
  <rect x="84" y="424" width="600" height="118" rx="8" fill="#E7EBF0" stroke="#CBD2DC" stroke-width="1.5"/>
  <line x1="284" y1="424" x2="284" y2="542" stroke="#CBD2DC" stroke-width="1.5"/>
  <line x1="484" y1="424" x2="484" y2="542" stroke="#CBD2DC" stroke-width="1.5"/>

  ${textPath(monoMed, 'CONTENDERS', 104, 454, 12, '#4A5464', 1)}
  ${textPath(displayBold, '10 Tested', 104, 496, 32, '#10151D', -0.5)}
  ${textPath(monoMed, '14 DIMENSIONS', 104, 524, 12, '#06684A', 0.6)}

  ${textPath(monoMed, 'TOP p99 TAIL', 304, 454, 12, '#4A5464', 1)}
  ${textPath(displayBold, '2.4 ms', 304, 496, 32, '#10151D', -0.5)}
  ${textPath(monoMed, '+/- 0.1ms 95% CI', 304, 524, 12, '#1C3FAA', 0.6)}

  ${textPath(monoMed, 'BEST $/1M OPS', 504, 454, 12, '#4A5464', 1)}
  ${textPath(displayBold, '$0.14', 504, 496, 32, '#06684A', -0.5)}
  ${textPath(monoMed, 'MIT SELF-HOST', 504, 524, 12, '#4A5464', 0.6)}

  <!-- Right Pareto Frontier Panel -->
  <rect x="724" y="132" width="396" height="410" rx="8" fill="#FFFFFF" stroke="#CBD2DC" stroke-width="1.5"/>
  ${textPath(monoMed, 'COST ($/1M) vs TAIL LATENCY (p99)', 748, 162, 13, '#10151D', 0.6)}
  <line x1="756" y1="184" x2="756" y2="478" stroke="#10151D" stroke-width="1.5"/>
  <line x1="756" y1="478" x2="1096" y2="478" stroke="#10151D" stroke-width="1.5"/>
  <polygon points="756,478 782,200 836,286 904,358 980,404 1068,438 1068,478" fill="#06684A" fill-opacity="0.08"/>
  <polyline points="${frontierPoly}" fill="none" stroke="#06684A" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  ${nodesSvg}
  ${textPath(monoMed, 'OPTIMAL PARETO FRONTIER (LOWER COST + FASTER p99)', 756, 514, 11, '#06684A', 0.4)}
</svg>`;

const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
