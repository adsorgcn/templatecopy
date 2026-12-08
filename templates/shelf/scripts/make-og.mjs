// Draws the default share image (public/og.png, 1200×630) and the home-screen
// icon (public/apple-touch-icon.png) from the same pottery drawings the site
// uses. Run after changing the name, tagline or colours:  npm run og
// Text is turned into outlines with the site's own fonts (Fraunces and Albert
// Sans, see src/lib/outline.ts), so the image looks the same on every machine.
// Needs the dev dependencies (sharp, opentype.js, @fontsource/*).
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const { drawPot } = await import(new URL('src/lib/pottery.ts', root).href);
const { site } = await import(new URL('src/site.config.ts', root).href);
const { typesetter } = await import(new URL('src/lib/outline.ts', root).href);
const t = await typesetter(fileURLToPath(root));
if (!t.ready) console.warn('opentype.js or @fontsource/* missing: run npm install first, falling back to system fonts');
const glazes = JSON.parse(readFileSync(new URL('src/content/glazes.json', root), 'utf8'));
const byId = Object.fromEntries(glazes.map((g) => [g.id, g]));

// librsvg does not understand CSS variables, so fill them in
const solid = (svg, g, clay = '#D5BD9A') =>
  svg
    .replaceAll('var(--ge)', g.edge)
    .replaceAll('var(--gi)', g.inside)
    .replaceAll('var(--g)', g.color)
    .replaceAll('var(--he)', g.edge)
    .replaceAll('var(--hi)', g.inside)
    .replaceAll('var(--h)', g.color)
    .replaceAll('var(--c)', clay);

const place = (svg, x, y, size) => svg.replace('<svg ', `<svg x="${x}" y="${y}" width="${size}" height="${size}" `);

const pots = [
  { form: 'carafe', glaze: 'kelp', x: 650, y: 189, size: 380 },
  { form: 'bowl', glaze: 'oat', x: 790, y: 266, size: 290 },
  { form: 'mug', glaze: 'persimmon', x: 928, y: 301, size: 250 },
]
  .map((p, i) => place(solid(drawPot({ form: p.form, uid: `og${i}`, seed: `og${i}`, grain: false }, true), byId[p.glaze]), p.x, p.y, p.size))
  .join('');

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F2ECE3"/>
  <rect x="680" y="0" width="520" height="630" fill="#E7DDCF"/>
  <circle cx="930" cy="300" r="215" fill="#F2ECE3" opacity=".55"/>
  ${pots}
  <path d="M640 513H1200" stroke="#2A1D15" stroke-width="2"/>
  <g transform="translate(80 92)" fill="none" stroke="#9E421C" stroke-linecap="round" stroke-linejoin="round">
    <path d="M24 3.4c11.5-.2 20.7 9.2 20.6 20.7-.2 11.3-9.1 20.4-20.7 20.5C12.6 44.7 3.3 35.6 3.4 24 3.6 12.4 12.6 3.6 24 3.4Z" stroke-width="2.4" transform="scale(1.5)"/>
    <path d="M18.6 34.4V14.6c4-.5 8.1-.4 12.2.3M18.6 23.7c3.1-.4 6.1-.3 9.1.2" stroke-width="2.6" transform="scale(1.5)"/>
  </g>
  ${t.text(site.name, 80, 300, 92, { serif: true, weight: 500, tracking: -0.03, fill: '#2A1D15', maxWidth: 590 })}
  ${t.text(site.tagline, 82, 372, 38, { serif: true, italic: true, weight: 400, fill: '#9E421C', maxWidth: 588 })}
  ${t.text(`HANDMADE STONEWARE · FIRING No. ${site.firing.number}`, 82, 540, 20, { weight: 600, tracking: 0.18, fill: '#665040', maxWidth: 588 })}
</svg>`;

const out = (p) => fileURLToPath(new URL(p, root));
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(out('public/og.png'));

const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 48 48"><rect width="48" height="48" fill="#9e421c"/><g fill="none" stroke="#f2ece3" stroke-linecap="round" stroke-linejoin="round" transform="translate(4.8 4.8) scale(.8)"><path d="M24 3.4c11.5-.2 20.7 9.2 20.6 20.7-.2 11.3-9.1 20.4-20.7 20.5C12.6 44.7 3.3 35.6 3.4 24 3.6 12.4 12.6 3.6 24 3.4Z" stroke-width="2.2"/><path d="M18.6 34.4V14.6c4-.5 8.1-.4 12.2.3M18.6 23.7c3.1-.4 6.1-.3 9.1.2" stroke-width="2.8"/></g><circle cx="29.6" cy="30.6" r="2" fill="#f2ece3"/></svg>`;
await sharp(Buffer.from(icon)).png().toFile(out('public/apple-touch-icon.png'));
console.log('wrote public/og.png and public/apple-touch-icon.png');
