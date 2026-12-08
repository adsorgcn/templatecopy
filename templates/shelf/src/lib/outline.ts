// Share images are drawn as SVG and turned into PNG by sharp, whose renderer
// cannot load web fonts. This turns their text into vector outlines with the
// site's own typefaces (Fraunces for display, Albert Sans for labels), so the
// images match the pages on any machine. Needs the dev dependencies
// opentype.js, @fontsource/fraunces and @fontsource/albert-sans; without them
// it falls back to plain <text> in a system font.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';

export interface Face {
  serif?: boolean;
  weight?: number;
  italic?: boolean;
}

export interface TextOptions extends Face {
  fill?: string;
  fillOpacity?: string | number;
  /** Extra space between letters in em, like CSS letter-spacing. */
  tracking?: number;
  anchor?: 'start' | 'middle' | 'end';
  /** The line is scaled down until it is no wider than this. */
  maxWidth?: number;
  transform?: string;
}

interface OtFont {
  getPath(text: string, x: number, y: number, size: number, o?: object): { toPathData(decimals?: number): string };
  getAdvanceWidth(text: string, size: number, o?: object): number;
}
type Opentype = { parse(buffer: ArrayBuffer): OtFont };

let loader: Promise<Opentype | null> | null = null;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const unesc = (s: string) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

/** Static font files: the web pages use the variable fonts, which opentype.js cannot read. */
function fontFile(f: Face) {
  const w = Math.min(900, Math.max(100, Math.round((f.weight ?? 400) / 100) * 100));
  return f.serif
    ? `@fontsource/fraunces/files/fraunces-latin-${w}-${f.italic ? 'italic' : 'normal'}.woff`
    : `@fontsource/albert-sans/files/albert-sans-latin-${w}-normal.woff`;
}

export async function typesetter(root = process.cwd()) {
  // @ts-ignore opentype.js ships no type declarations; the part we use is typed above
  loader ??= import('opentype.js').then((m) => (m.default ?? m) as Opentype).catch(() => null);
  const ot = await loader;
  const resolve = createRequire(join(root, 'package.json')).resolve;
  const fonts = new Map<string, OtFont | null>();

  const font = (f: Face) => {
    const key = fontFile(f);
    if (!fonts.has(key)) {
      try {
        const b = readFileSync(resolve(key));
        fonts.set(key, ot ? ot.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer) : null);
      } catch {
        fonts.set(key, null);
      }
    }
    return fonts.get(key) ?? null;
  };

  /** Width of a line, without the letter-spacing after its last letter. */
  const width = (str: string, size: number, o: Face & { tracking?: number } = {}) => {
    const f = font(o);
    const ls = o.tracking ?? 0;
    return f ? f.getAdvanceWidth(str, size, { letterSpacing: ls }) - ls * size : str.length * size * 0.55;
  };

  /** One line of text as a filled outline (or as <text> if the fonts are missing). */
  const text = (str: string, x: number, y: number, size: number, o: TextOptions = {}) => {
    let s = size;
    let w = width(str, s, o);
    if (o.maxWidth && w > o.maxWidth) {
      s *= o.maxWidth / w;
      w = o.maxWidth;
    }
    const paint =
      (o.fill ? ` fill="${o.fill}"` : '') +
      (o.fillOpacity != null ? ` fill-opacity="${o.fillOpacity}"` : '') +
      (o.transform ? ` transform="${o.transform}"` : '');
    const f = font(o);
    if (!f) {
      const family = o.serif ? "Georgia, 'DejaVu Serif', serif" : "Arial, Helvetica, 'DejaVu Sans', sans-serif";
      return `<text x="${x}" y="${y}" font-family="${family}" font-size="${+s.toFixed(2)}" font-weight="${o.weight ?? 400}"${o.italic ? ' font-style="italic"' : ''}${o.tracking ? ` letter-spacing="${o.tracking}em"` : ''}${o.anchor && o.anchor !== 'start' ? ` text-anchor="${o.anchor}"` : ''}${paint}>${esc(str)}</text>`;
    }
    const x0 = o.anchor === 'middle' ? x - w / 2 : o.anchor === 'end' ? x - w : x;
    const d = f.getPath(str, x0, y, s, { letterSpacing: o.tracking ?? 0 }).toPathData(2);
    return `<path d="${d}"${paint}/>`;
  };

  /** Swaps every <text> element of an SVG string for outlines in Albert Sans. */
  const outline = (svg: string) =>
    svg.replace(/<text\b([^>]*)>([^<]*)<\/text>/g, (whole, attrs: string, body: string) => {
      const a: Record<string, string> = {};
      for (const [, k, v] of attrs.matchAll(/([\w:-]+)="([^"]*)"/g)) a[k] = v;
      for (const decl of (a.style ?? '').split(';')) {
        const [k, v] = decl.split(':').map((t) => t.trim());
        if (k && v && !(k in a)) a[k] = v;
      }
      if (!font({ weight: parseInt(a['font-weight'] ?? '400', 10) })) return whole;
      const size = parseFloat(a['font-size'] ?? '16');
      const ls = a['letter-spacing'] ?? '0';
      return text(unesc(body), parseFloat(a.x ?? '0'), parseFloat(a.y ?? '0'), size, {
        weight: parseInt(a['font-weight'] ?? '400', 10),
        tracking: ls.endsWith('em') ? parseFloat(ls) : parseFloat(ls) / size || 0,
        anchor: a['text-anchor'] as TextOptions['anchor'],
        fill: a.fill,
        fillOpacity: a['fill-opacity'],
        transform: a.transform,
      });
    });

  return { ready: Boolean(ot && font({}) && font({ serif: true })), text, width, outline };
}
