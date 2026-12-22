// Generates public/og.png (1200x630 share plate) from a bound legal brief folio SVG.
// Run after editing site.name or site.tagline in src/site.config.ts: npm run og
// All text is converted to SVG <path> outlines with opentype.js using the site's static
// Fontsource WOFF packages, so sharp renders identically without relying on system fonts.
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

const serifSemi = load('@fontsource/eb-garamond/files/eb-garamond-latin-600-normal.woff');
const serifItalic = load('@fontsource/eb-garamond/files/eb-garamond-latin-500-italic.woff');
const mono = load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff');

const text = (font, str, x, y, size, fill, spacingPx = 0) => {
  const p = font.getPath(str, x, y, size, { letterSpacing: spacingPx / size });
  return `<path d="${p.toPathData(2)}" fill="${fill}"/>`;
};

const width = (font, str, size, spacingPx = 0) =>
  font.getAdvanceWidth(str, size) + spacingPx * Math.max(str.length - 1, 0);

const { name, tagline } = site;
const words = tagline.split(/\s+/);
const mid = Math.ceil(words.length / 2);
const line1 = words.slice(0, mid).join(' ');
const rawLine2 = words.slice(mid).join(' ');
const line2 = rawLine2.endsWith('.') ? rawLine2 : `${rawLine2}.`;

const maxW = 690;
const baseSize = 62;
const size = Math.min(
  baseSize,
  Math.floor(
    (baseSize * maxW) /
      Math.max(width(serifSemi, line1, baseSize, -0.8), width(serifItalic, line2, baseSize, -0.8), 1),
  ),
);
const track = (-0.8 * size) / baseSize;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <!-- Archival Rag Ground -->
  <rect width="1200" height="630" fill="#FAF8F3"/>
  <!-- Outer Bound Folio Frame & Double Spine -->
  <rect x="34" y="34" width="1132" height="562" fill="none" stroke="#10282C" stroke-width="2"/>
  <rect x="40" y="40" width="1120" height="550" fill="none" stroke="#D6D0C2" stroke-width="1"/>
  <line x1="68" y1="34" x2="68" y2="596" stroke="#10282C" stroke-width="2"/>
  <line x1="74" y1="34" x2="74" y2="596" stroke="#10282C" stroke-width="1"/>

  <!-- Right Docket Schedule Column -->
  <rect x="828" y="35" width="337" height="503" fill="#EFECE2"/>
  <line x1="828" y1="34" x2="828" y2="596" stroke="#10282C" stroke-width="2"/>

  <!-- Top & Bottom Horizontal Double Rules -->
  <line x1="34" y1="112" x2="1166" y2="112" stroke="#10282C" stroke-width="2"/>
  <line x1="34" y1="117" x2="1166" y2="117" stroke="#10282C" stroke-width="1"/>
  <line x1="34" y1="538" x2="1166" y2="538" stroke="#10282C" stroke-width="2"/>

  <!-- Top Chambers Masthead -->
  <rect x="96" y="56" width="34" height="36" fill="#FAF8F3" stroke="#10282C" stroke-width="1.75"/>
  <rect x="102" y="61" width="22" height="26" fill="none" stroke="#875616" stroke-width="1"/>
  ${text(serifItalic, '§', 107, 81, 22, '#9E2B1E', 0)}
  ${text(serifSemi, name, 144, 83, 30, '#10282C', -0.4)}
  ${text(mono, 'FOLIO § 01 // CHAMBERS MEMORANDUM', 458, 80, 14, '#4B5759', 1)}
  <rect x="854" y="57" width="286" height="34" fill="#10282C"/>
  ${text(mono, 'FIXED STAGE · CAPPED FEES', 874, 79, 13.5, '#FAF8F3', 1)}

  <!-- Left Editorial Brief Headline -->
  ${text(serifItalic, '§ 01 — Commercial Law, International Tax & Dispute Chambers', 98, 178, 22, '#875616', 0)}
  ${text(serifSemi, line1, 98, 266, size, '#10282C', track)}
  ${text(serifItalic, line2, 98, 266 + Math.round(size * 1.18), size, '#875616', track)}

  <!-- Hairline Citation Divider -->
  <line x1="98" y1="426" x2="788" y2="426" stroke="#875616" stroke-width="1.25"/>
  <rect x="98" y="413" width="234" height="26" fill="#F2EAD9" stroke="#875616" stroke-width="1"/>
  ${text(mono, '24H CONFLICT CLEARANCE', 112, 430, 13, '#875616', 0.8)}
  ${text(mono, 'CORPORATE & M&A · TREATY TAX · IP LICENSING · ARBITRATION', 98, 486, 14.5, '#4B5759', 1)}

  <!-- Right Preliminary Engagement Memorandum Plate -->
  ${text(mono, 'PRELIMINARY DOSSIER // § P-02', 856, 154, 13, '#875616', 0.8)}
  <rect x="856" y="174" width="282" height="128" fill="#FAF8F3" stroke="#10282C" stroke-width="1.5"/>
  <line x1="856" y1="210" x2="1138" y2="210" stroke="#D6D0C2" stroke-width="1"/>
  ${text(mono, 'PHASE I WRITTEN OPINION', 872, 197, 12.5, '#10282C', 0.7)}
  ${text(serifSemi, '$3,200', 872, 258, 44, '#10282C', -0.8)}
  ${text(mono, 'FIXED FEE · 6-8 BUSINESS DAYS', 872, 284, 11.5, '#875616', 0.6)}

  <line x1="856" y1="330" x2="1138" y2="330" stroke="#D6D0C2" stroke-width="1"/>
  ${text(mono, 'PHASE II EXECUTION CAP', 856, 358, 12.5, '#4B5759', 0.8)}
  ${text(serifSemi, '$6,800 – $9,500', 856, 402, 36, '#10282C', -0.6)}

  <line x1="856" y1="428" x2="1138" y2="428" stroke="#D6D0C2" stroke-width="1"/>
  ${text(mono, 'MANDATES UNDER WRITTEN CAP', 856, 456, 12.5, '#4B5759', 0.8)}
  ${text(serifSemi, '94%', 856, 502, 40, '#9E2B1E', -0.6)}
  ${text(mono, 'ZERO JUNIOR PADDING', 950, 496, 12, '#4B5759', 0.6)}

  <!-- Bottom Colophon -->
  ${text(mono, 'LONDON · TORONTO // 14-PARTNER CHAMBERS', 98, 574, 15, '#10282C', 1.1)}
  ${text(mono, 'ALDER & VANCE LLP', 944, 574, 15, '#4B5759', 1.1)}
</svg>`;

const out = join(root, 'public/og.png');
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
