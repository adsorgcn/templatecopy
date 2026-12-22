// Generates public/og.png (1200x630 share card) from an inline patchbay SVG.
// Run after editing `name` or `tagline` in src/site.config.ts:  npm run og
// Text is converted to vector outlines using local @fontsource/outfit and @fontsource/fira-code.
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

const displayBold = load('@fontsource/outfit/files/outfit-latin-600-normal.woff');
const displayRegular = load('@fontsource/outfit/files/outfit-latin-400-normal.woff');
const mono = load('@fontsource/fira-code/files/fira-code-latin-500-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(1)}" fill="${fill}"/>`;
};
const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const { name, tagline, edition } = site;

// Wrap tagline cleanly across two balanced lines
const words = tagline.split(/\s+/);
const mid = Math.ceil(words.length / 2);
const line1 = words.slice(0, mid).join(' ');
const line2 = words.slice(mid).join(' ');

const maxW = 680;
const baseSize = 56;
const size = Math.min(
  baseSize,
  Math.floor((baseSize * maxW) / Math.max(width(displayBold, line1, baseSize, -1.2), width(displayRegular, line2, baseSize, -1.2), 1)),
);
const track = (-1.2 * size) / baseSize;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="rack" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#13171D"/>
      <stop offset="1" stop-color="#0E1013"/>
    </linearGradient>
    <linearGradient id="cableGold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#F8D377"/>
      <stop offset="1" stop-color="#F2BE4B"/>
    </linearGradient>
    <radialGradient id="amberGlow" cx="0.78" cy="0.46" r="0.42">
      <stop offset="0" stop-color="#F2BE4B" stop-opacity="0.22"/>
      <stop offset="0.6" stop-color="#F2BE4B" stop-opacity="0.05"/>
      <stop offset="1" stop-color="#F2BE4B" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#rack)"/>
  <rect width="1200" height="630" fill="url(#amberGlow)"/>

  <!-- Outer rack frame & corner mounting bolts -->
  <rect x="36" y="36" width="1128" height="558" rx="18" fill="#161A20" fill-opacity="0.72" stroke="#2B3340" stroke-width="1.5"/>
  <circle cx="62" cy="62" r="5" fill="#0E1013" stroke="#2B3340" stroke-width="1.5"/>
  <circle cx="1138" cy="62" r="5" fill="#0E1013" stroke="#2B3340" stroke-width="1.5"/>
  <circle cx="62" cy="568" r="5" fill="#0E1013" stroke="#2B3340" stroke-width="1.5"/>
  <circle cx="1138" cy="568" r="5" fill="#0E1013" stroke="#2B3340" stroke-width="1.5"/>

  <!-- Left brand header -->
  <g transform="translate(84 88)">
    <rect width="40" height="40" rx="9" fill="#0E1013" stroke="#2B3340" stroke-width="1.5"/>
    <circle cx="12" cy="12" r="3.6" fill="#1F252E" stroke="#F2BE4B" stroke-width="1.8"/>
    <circle cx="28" cy="12" r="3.6" fill="#1F252E" stroke="#9AA3B2" stroke-width="1.4"/>
    <circle cx="12" cy="28" r="3.6" fill="#1F252E" stroke="#3EE08F" stroke-width="1.8"/>
    <circle cx="28" cy="28" r="3.6" fill="#1F252E" stroke="#F2BE4B" stroke-width="1.8"/>
    <path d="M15.5 12 C22 12, 18 28, 24.5 28" stroke="#F2BE4B" stroke-width="2.4" stroke-linecap="round"/>
  </g>
  ${text(displayBold, name, 138, 118, 30, '#F2F3F5', -0.4)}
  <rect x="${Math.round(138 + width(displayBold, name, 30, -0.4) + 18)}" y="94" width="118" height="28" rx="6" fill="#1F252E" stroke="#2B3340"/>
  ${text(mono, edition, Math.round(138 + width(displayBold, name, 30, -0.4) + 34), 113, 14, '#F2BE4B', 1)}

  <!-- Headline -->
  ${text(mono, 'OPEN AGENT SKILL & MCP SERVER REGISTRY', 84, 212, 15, '#9AA3B2', 1.8)}
  ${text(displayBold, line1, 84, 292, size, '#F2F3F5', track)}
  ${text(displayRegular, line2, 84, 362, size, '#F2BE4B', track)}

  <!-- Capability pills -->
  <g transform="translate(84 416)">
    <rect width="178" height="36" rx="8" fill="#1F252E" stroke="#2B3340"/>
    <circle cx="18" cy="18" r="4.5" fill="#3EE08F"/>
    ${text(mono, 'FS: READ-ONLY', 34, 23, 14, '#F2F3F5', 0.6)}

    <rect x="192" width="166" height="36" rx="8" fill="#1F252E" stroke="#2B3340"/>
    <circle cx="210" cy="18" r="4.5" fill="#3EE08F"/>
    ${text(mono, 'NET: OFFLINE', 226, 23, 14, '#F2F3F5', 0.6)}

    <rect x="372" width="156" height="36" rx="8" fill="#1F252E" stroke="#2B3340"/>
    <circle cx="390" cy="18" r="4.5" fill="#F2BE4B"/>
    ${text(mono, 'BUDGET <500T', 406, 23, 14, '#F2BE4B', 0.6)}
  </g>

  <!-- Right modular patchbay module schematic -->
  <g transform="translate(796 108)">
    <rect width="316" height="368" rx="14" fill="#0E1013" stroke="#2B3340" stroke-width="1.5"/>
    <line x1="0" y1="48" x2="316" y2="48" stroke="#2B3340"/>
    ${text(mono, 'PATCHBAY // DRY-RUN', 22, 30, 13, '#9AA3B2', 1.2)}
    <circle cx="288" cy="25" r="4.5" fill="#3EE08F"/>

    <!-- Host sockets left -->
    <g transform="translate(24 76)">
      <rect width="108" height="44" rx="8" fill="#1F252E" stroke="#F2BE4B" stroke-width="1.5"/>
      ${text(mono, 'MCP.JSON', 14, 27, 13, '#F2BE4B', 0.5)}
      <circle cx="92" cy="22" r="5" fill="#0E1013" stroke="#F2BE4B" stroke-width="2"/>
    </g>
    <g transform="translate(24 136)">
      <rect width="108" height="44" rx="8" fill="#161A20" stroke="#2B3340"/>
      ${text(mono, 'CLI HOST', 14, 27, 13, '#9AA3B2', 0.5)}
      <circle cx="92" cy="22" r="5" fill="#0E1013" stroke="#2B3340" stroke-width="2"/>
    </g>
    <g transform="translate(24 196)">
      <rect width="108" height="44" rx="8" fill="#161A20" stroke="#2B3340"/>
      ${text(mono, 'SKILL.MD', 14, 27, 13, '#9AA3B2', 0.5)}
      <circle cx="92" cy="22" r="5" fill="#0E1013" stroke="#2B3340" stroke-width="2"/>
    </g>

    <!-- Audit sockets right -->
    <g transform="translate(184 106)">
      <rect width="108" height="44" rx="8" fill="#1F252E" stroke="#3EE08F" stroke-width="1.5"/>
      <circle cx="16" cy="22" r="5" fill="#0E1013" stroke="#3EE08F" stroke-width="2"/>
      ${text(mono, '380 TOK', 32, 27, 13, '#3EE08F', 0.5)}
    </g>
    <g transform="translate(184 180)">
      <rect width="108" height="44" rx="8" fill="#1F252E" stroke="#F2BE4B" stroke-width="1.5"/>
      <circle cx="16" cy="22" r="5" fill="#0E1013" stroke="#F2BE4B" stroke-width="2"/>
      ${text(mono, 'VERIFIED', 30, 27, 13, '#F2F3F5', 0.5)}
    </g>

    <!-- Patch cables -->
    <path d="M116 98 C156 98, 152 128, 200 128" fill="none" stroke="url(#cableGold)" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M200 128 C230 156, 170 202, 200 202" fill="none" stroke="#3EE08F" stroke-width="2.2" stroke-dasharray="4 4" stroke-linecap="round"/>

    <!-- Trace footer inside module -->
    <rect x="20" y="268" width="276" height="78" rx="8" fill="#161A20" stroke="#2B3340"/>
    ${text(mono, '01 trigger -> schema-migrator', 34, 294, 12, '#9AA3B2', 0.3)}
    ${text(mono, '02 verdict -> SAFE (0 locks)', 34, 316, 12, '#3EE08F', 0.3)}
    ${text(mono, 'sha256:9f4c...e81a', 34, 336, 11, '#F2BE4B', 0.3)}
  </g>

  <!-- Bottom hairline readout -->
  <line x1="84" y1="516" x2="1116" y2="516" stroke="#2B3340"/>
  ${text(mono, '5-HOST CONFIG MORPH  //  ZERO-TRUST CAPABILITY MATRIX  //  DETERMINISTIC TRACES', 84, 550, 15, '#9AA3B2', 1.4)}
</svg>`;

writeFileSync(join(root, 'scripts/og.svg'), svg);
const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
