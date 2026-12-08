// Renders scripts/og.svg to public/og.png (1200×630). Run: npm run og
// Edit the words in og.svg, then run this again. Every <text> in og.svg is turned
// into outlines with the site's own fonts (IBM Plex Sans / IBM Plex Mono, read from
// the static @fontsource packages), so the image looks the same on every machine.
// Supported on <text>: x, y, font-family, font-size, font-weight, letter-spacing,
// fill, text-anchor (start | middle | end); on <tspan>: fill, dx.
// Needs the dev dependencies (sharp, opentype.js 1.3.4, @fontsource/ibm-plex-sans).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import opentype from 'opentype.js';

const src = fileURLToPath(new URL('./og.svg', import.meta.url));
const out = fileURLToPath(new URL('../public/og.png', import.meta.url));
const modules = fileURLToPath(new URL('../node_modules/', import.meta.url));

const families = {
  sans: { dir: '@fontsource/ibm-plex-sans', file: 'ibm-plex-sans', weights: [100, 200, 300, 400, 500, 600, 700] },
  mono: { dir: '@fontsource/ibm-plex-mono', file: 'ibm-plex-mono', weights: [400, 500, 600] },
};
const cache = new Map();
function fontFor(family = '', weight = 400) {
  const fam = /mono/i.test(family) ? families.mono : families.sans;
  const w = fam.weights.reduce((a, b) => (Math.abs(b - weight) < Math.abs(a - weight) ? b : a));
  const key = `${fam.file}-${w}`;
  if (!cache.has(key)) {
    const buf = readFileSync(`${modules}${fam.dir}/files/${fam.file}-latin-${w}-normal.woff`);
    cache.set(key, opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength)));
  }
  return cache.get(key);
}

const attrs = (s) => Object.fromEntries([...s.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const decode = (s) =>
  s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');

function outline(attrText, inner) {
  const a = attrs(attrText);
  const size = Number(a['font-size'] || 16);
  const font = fontFor(a['font-family'], Number(a['font-weight'] || 400));
  const spacing = Number(a['letter-spacing'] || 0) / size; // opentype.js takes em
  const runs = [];
  for (const m of inner.matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>|([^<]+)/g)) {
    if (m[1] !== undefined) {
      const t = attrs(m[1]);
      runs.push({ text: decode(m[2]), fill: t.fill || a.fill || '#000', dx: Number(t.dx || 0) });
    } else if (m[3].trim()) {
      runs.push({ text: decode(m[3].trim()), fill: a.fill || '#000', dx: 0 });
    }
  }
  const opts = { letterSpacing: spacing };
  const total = runs.reduce((w, r) => w + r.dx + font.getAdvanceWidth(r.text, size, opts), 0);
  const anchor = a['text-anchor'] || 'start';
  let x = Number(a.x || 0) - (anchor === 'middle' ? total / 2 : anchor === 'end' ? total : 0);
  const y = Number(a.y || 0);
  return runs
    .map((r) => {
      x += r.dx;
      const d = font.getPath(r.text, x, y, size, opts).toPathData(2);
      x += font.getAdvanceWidth(r.text, size, opts);
      return `<path d="${d}" fill="${r.fill}"/>`;
    })
    .join('');
}

const svg = readFileSync(src, 'utf8').replace(/<text\b([^>]*)>([\s\S]*?)<\/text>/g, (_, a, inner) => outline(a, inner));
await sharp(Buffer.from(svg), { density: 144 }).resize(1200, 630).png({ compressionLevel: 9 }).toFile(out);
console.log('public/og.png written');
