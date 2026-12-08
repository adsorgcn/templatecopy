// Draws the default share image (public/og.png, 1200×630) from an SVG.
// Run with: npm run og   — re-run after changing the name or tagline.
// Text is turned into outlines with the site's own fonts (Archivo + Martian Mono),
// so the image looks the same on every machine. Needs the dev dependencies
// (sharp, opentype.js, @fontsource/archivo, @fontsource/martian-mono).
import sharp from 'sharp';
import opentype from 'opentype.js';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const loadFont = (file) => {
  const buf = readFileSync(join(root, 'node_modules', file));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};
// the site sets Archivo with a wide stretch; the static files only ship the normal width
const display = loadFont('@fontsource/archivo/files/archivo-latin-800-normal.woff');
const mono = loadFont('@fontsource/martian-mono/files/martian-mono-latin-400-normal.woff');
const text = (font, str, x, y, size, fill, spacing = 0) =>
  `<path d="${font.getPath(str, x, y, size, { letterSpacing: spacing }).toPathData(1)}" fill="${fill}"/>`;
const width = (font, str, size, spacing = 0) => font.getAdvanceWidth(str, size, { letterSpacing: spacing });

const name = 'Sweepline';
const tagline = 'AI tools, tested and plotted.';
// the tagline is set on three lines; the last word gets the highlighter
const words = tagline.split(' ');
const line3 = words.pop();
const line1 = words.slice(0, 2).join(' ');
const line2 = words.slice(2).join(' ');
const paper = '#f1efe8';
const ink = '#11130f';
const signal = '#d0ff2e';
const head = { size: 88, spacing: -0.025 };
const line3W = width(display, line3, head.size, head.spacing);

const cx = 905;
const cy = 315;
const R = 250;
const polar = (deg, r) => {
  const a = (deg * Math.PI) / 180;
  return [cx + Math.sin(a) * r, cy - Math.cos(a) * r];
};

let ticks = '';
for (let t = 0; t < 360; t += 5) {
  const len = t % 45 === 0 ? 18 : t % 15 === 0 ? 11 : 6;
  const [x1, y1] = polar(t, R + 6);
  const [x2, y2] = polar(t, R + 6 + len);
  ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${ink}" stroke-width="${t % 45 === 0 ? 2.5 : 1.3}"/>`;
}

let trail = '';
for (let i = 0; i < 24; i++) {
  const a1 = 300 - (i + 1) * 2;
  const a2 = 300;
  const [x1, y1] = polar(a1, R);
  const [x2, y2] = polar(a2, R);
  const op = 0.017; // nested wedges stack into a smooth fade
  trail += `<path d="M${cx} ${cy}L${x1.toFixed(1)} ${y1.toFixed(1)}A${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}Z" fill="${signal}" fill-opacity="${op}"/>`;
}
const [ex, ey] = polar(300, R);

// pseudo-random but fixed blips
let blips = '';
let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
for (let s = 0; s < 8; s++) {
  for (let k = 0; k < 4; k++) {
    const deg = s * 45 + 6 + rand() * 33;
    const ring = 1 + Math.floor(rand() * 4);
    const r = R * (0.1 + 0.225 * (ring - 1) + 0.225 * (0.3 + rand() * 0.4));
    const [x, y] = polar(deg, r);
    const size = 4 + rand() * 6;
    const lit = deg > 250 && deg < 300;
    blips += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${size.toFixed(1)}" fill="${signal}" fill-opacity="${lit ? 1 : 0.5}"/>`;
  }
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${paper}"/>
  ${ticks}
  <circle cx="${cx}" cy="${cy}" r="${R}" fill="${ink}"/>
  ${[0.325, 0.55, 0.775].map((f) => `<circle cx="${cx}" cy="${cy}" r="${R * f}" fill="none" stroke="${signal}" stroke-opacity="0.24" stroke-width="1.5"/>`).join('')}
  ${[0, 45, 90, 135].map((d) => { const [x1, y1] = polar(d, R); const [x2, y2] = polar(d + 180, R); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${signal}" stroke-opacity="0.14" stroke-dasharray="3 7"/>`; }).join('')}
  ${trail}
  <line x1="${cx}" y1="${cy}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${signal}" stroke-width="2.5"/>
  ${blips}
  <circle cx="${cx}" cy="${cy}" r="5" fill="${signal}"/>

  <g transform="translate(72 92)">
    <circle cx="22" cy="22" r="22" fill="${ink}"/>
    <circle cx="22" cy="22" r="13" fill="none" stroke="${signal}" stroke-opacity=".4"/>
    <path d="M22 22V1.5a20.5 20.5 0 0 1 14.5 6z" fill="${signal}" fill-opacity=".4"/>
    <circle cx="31" cy="13" r="3.2" fill="${signal}"/>
    ${text(display, name, 62, 31, 26, ink, -0.03)}
  </g>
  ${text(display, line1, 72, 270, head.size, ink, head.spacing)}
  ${text(display, line2, 72, 350, head.size, ink, head.spacing)}
  <rect x="66" y="368" width="${Math.round(line3W + 10)}" height="84" fill="${signal}"/>
  ${text(display, line3, 72, 430, head.size, ink, head.spacing)}
  <line x1="72" y1="520" x2="560" y2="520" stroke="${ink}" stroke-width="2"/>
  ${text(mono, '32 TOOLS · 8 SECTORS · 30 DAYS EACH', 72, 552, 17, ink, 0.06)}
</svg>`;

writeFileSync(new URL('./og-source.svg', import.meta.url), svg);
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(new URL('../public/og.png', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
console.log('public/og.png written');
