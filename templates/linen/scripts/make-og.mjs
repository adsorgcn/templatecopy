/**
 * Generates public/og.png (1200×630) using the Nordic daylight linen tile motif,
 * fine-line anatomical movement drawings, and outlined Lora + Figtree typography.
 * Run after editing site.name or site.tagline: `npm run og`
 */
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const { site } = await import(new URL('src/site.config.ts', root).href);
const { typesetter } = await import(new URL('src/lib/outline.ts', root).href);
const t = await typesetter(fileURLToPath(root));

if (!t.ready) {
  console.warn('opentype.js or @fontsource/* missing: run npm install first');
}

// Split tagline softly across two balanced lines if needed
const words = site.tagline.split(/\s+/);
const mid = Math.ceil(words.length / 2);
const tagLine1 = words.slice(0, mid).join(' ');
const tagLine2 = words.slice(mid).join(' ');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F8F4EC"/>

  <!-- Left oatmeal editorial tile -->
  <rect x="24" y="24" width="716" height="582" rx="24" fill="#EFE8DC"/>
  <!-- Inner birch triage pill -->
  <rect x="64" y="64" width="286" height="44" rx="14" fill="#E2D5C1"/>
  <circle cx="88" cy="86" r="5" fill="#8E3646"/>
  ${t.text('DAYLIGHT PHYSIOTHERAPY', 104, 92, 14, { weight: 600, tracking: 0.14, fill: '#2A1C26', maxWidth: 230 })}

  <!-- Brand mark tile -->
  <rect x="64" y="146" width="56" height="56" rx="14" fill="#8E3646"/>
  <g transform="translate(68 150)" fill="none" stroke="#F8F4EC" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M24 38C24 27 25.5 18 31 11"/>
    <path d="M24 34C17.5 31 14 24.5 16 16C21.5 15.5 27.5 18.5 29.5 24.5"/>
    <path d="M24.8 25.5C29.5 24 33.5 26 34 31C29.5 32.5 25.8 31 24.2 28"/>
  </g>

  ${t.text(site.name, 64, 294, 82, { serif: true, weight: 500, tracking: -0.02, fill: '#2A1C26', maxWidth: 620 })}
  ${t.text(tagLine1, 66, 366, 34, { serif: true, italic: true, weight: 400, fill: '#8E3646', maxWidth: 620 })}
  ${tagLine2 ? t.text(tagLine2, 66, 410, 34, { serif: true, italic: true, weight: 400, fill: '#8E3646', maxWidth: 620 }) : ''}

  <!-- Bottom info strip inside oatmeal tile -->
  <rect x="64" y="486" width="636" height="80" rx="16" fill="#F8F4EC"/>
  ${t.text('60-MINUTE ONE-ON-ONE CARE · TRANSPARENT FEES · DIRECT RECEIPTS', 92, 532, 15, { weight: 600, tracking: 0.11, fill: '#614E59', maxWidth: 580 })}

  <!-- Right interlocking tiles: upper plum anatomical study + lower birch summary -->
  <rect x="748" y="24" width="428" height="422" rx="24" fill="#2A1C26"/>
  <g transform="translate(778 52)" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <!-- Fine-line botanical & anatomical scapula/spine arc -->
    <circle cx="184" cy="166" r="126" stroke="#614E59" stroke-width="1.2" stroke-dasharray="4 6"/>
    <circle cx="184" cy="166" r="88" stroke="#614E59" stroke-width="1.2"/>
    <path d="M184 44C181 96 175 138 184 192C192 238 186 274 180 302" stroke="#F8F4EC" stroke-width="1.8"/>
    <path d="M184 96C146 98 116 126 112 164C142 168 168 152 182 128" stroke="#E8A4B0" stroke-width="1.5"/>
    <path d="M184 96C222 98 252 126 256 164C226 168 200 152 186 128" stroke="#E2D5C1" stroke-width="1.5"/>
    <path d="M142 214C158 202 210 202 226 214" stroke="#E2D5C1" stroke-width="1.3"/>
    <path d="M150 242C166 232 202 232 218 242" stroke="#E2D5C1" stroke-width="1.3"/>
    <circle cx="184" cy="96" r="4.5" fill="#E8A4B0"/>
    <circle cx="184" cy="192" r="4.5" fill="#F8F4EC"/>
  </g>
  ${t.text('PLATE II · SCAPULA & THORACIC GLIDE', 784, 412, 13, { weight: 600, tracking: 0.14, fill: '#D8CCC0', maxWidth: 356 })}

  <rect x="748" y="454" width="428" height="152" rx="24" fill="#E2D5C1"/>
  ${t.text('FIRST-VISIT TRIAGE', 784, 502, 14, { weight: 600, tracking: 0.14, fill: '#614E59', maxWidth: 356 })}
  ${t.text('60 min · $140 initial hour', 784, 544, 28, { serif: true, weight: 500, fill: '#2A1C26', maxWidth: 356 })}
  ${t.text('From $21 out-of-pocket with extended plan', 784, 578, 16, { weight: 500, fill: '#8E3646', maxWidth: 356 })}
</svg>`;

const outPath = fileURLToPath(new URL('public/og.png', root));
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(outPath);
console.log('wrote public/og.png');
