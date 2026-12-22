// Builds public/og.png (1200×630 share image) from a telemetry dossier SVG.
// Run after updating name or tagline in src/site.config.ts:  npm run og
// Text is converted to vector outlines using opentype.js + static @fontsource/*.woff
// so the generated PNG renders identically on every build machine.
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

const sansBold = load('@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff');
const serif = load('@fontsource/crimson-pro/files/crimson-pro-latin-500-normal.woff');
const serifItalic = load('@fontsource/crimson-pro/files/crimson-pro-latin-500-italic.woff');
const mono = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(1)}" fill="${fill}"/>`;
};
const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const { name, tagline } = site;

const words = tagline.trim().split(/\s+/);
const mid = Math.ceil(words.length / 2);
const line1 = words.slice(0, mid).join(' ');
const rest = words.slice(mid).join(' ');
const line2 = rest ? (/[.!?]$/.test(rest) ? rest : `${rest}.`) : '';

const maxW = 1200 - 96 * 2;
const size = Math.min(
  72,
  Math.floor((72 * maxW) / Math.max(width(serif, line1, 72, -1.5), width(serifItalic, line2, 72, -1.5), 1)),
);
const track = (-1.5 * size) / 72;

const gridLines = Array.from({ length: 12 }, (_, i) => {
  const y = 80 + i * 42;
  return `<line x1="48" y1="${y}" x2="1152" y2="${y}" stroke="#D4D9E4" stroke-opacity="0.5" stroke-width="1"/>`;
}).join('');

// 90-day telemetry heartbeat bars along the lower dossier band
const bars = Array.from({ length: 90 }, (_, i) => {
  const day = i + 1;
  const degraded = day === 31 || day === 68;
  const x = 96 + i * 11.2;
  const h = degraded ? 42 : 24 + ((i * 17 + 11) % 13);
  const y = 504 - h;
  const fill = degraded ? '#A15207' : '#067652';
  const opacity = degraded ? '1' : '0.84';
  return `<rect x="${x.toFixed(1)}" y="${y}" width="7.2" height="${h}" rx="2" fill="${fill}" fill-opacity="${opacity}"/>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#EAECEF"/>
  <rect x="22" y="22" width="1156" height="586" rx="22" fill="#F5F6FA" stroke="#D4D9E4" stroke-width="1.5"/>
  <rect x="38" y="38" width="1124" height="554" rx="14" fill="none" stroke="#1B46C2" stroke-opacity="0.22" stroke-width="1"/>
  ${gridLines}

  <g transform="translate(96 80)">
    <rect width="40" height="40" rx="9" fill="#10182C"/>
    <circle cx="20" cy="20" r="12.5" stroke="#D4D9E4" stroke-opacity="0.3" stroke-width="1.2" fill="none"/>
    <circle cx="20" cy="20" r="7.5" stroke="#1B46C2" stroke-width="1.6" fill="none"/>
    <path d="M7 20h5l2.6-5.8 3.8 11.6 2.8-8 2.2 2.2h9.6" stroke="#F5F6FA" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <circle cx="31" cy="10" r="2.6" fill="#067652"/>
  </g>
  ${text(sansBold, name, 152, 111, 31, '#10182C', -0.5)}
  ${text(mono, '99.984% 90D QUORUM SLA  ·  p95: 34 MS', 748, 107, 15, '#067652', 0.8)}

  ${text(mono, 'TELEMETRY DOSSIER // SYNTHETIC UPTIME · STATUS · TRUST CENTER', 96, 178, 14, '#1B46C2', 1.5)}

  ${text(serif, line1, 96, 272, size, '#10182C', track)}
  ${line2 ? text(serifItalic, line2, 96, 356, size, '#1B46C2', track) : ''}

  <rect x="82" y="438" width="1036" height="82" rx="12" fill="#EAECEF" fill-opacity="0.82" stroke="#D4D9E4" stroke-width="1"/>
  ${bars}

  <circle cx="102" cy="554" r="5" fill="#067652"/>
  ${text(mono, '3-OF-5 REGIONAL QUORUM  ·  2,880 CHECKS/DAY  ·  CONTINUOUS CONTROL EVIDENCE', 120, 559, 15, '#4D566A', 1.1)}
</svg>`;

writeFileSync(join(root, 'scripts/og.svg'), svg);
const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
