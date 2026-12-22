/**
 * Converts text in SVG share cards into crisp vector <path> outlines using
 * opentype.js and the static @fontsource/lora + @fontsource/figtree WOFF files.
 * Guarantees public/og.png renders identically on any machine without system fonts.
 */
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
  tracking?: number;
  anchor?: 'start' | 'middle' | 'end';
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

function fontFile(f: Face) {
  const rawWeight = Math.round((f.weight ?? 400) / 100) * 100;
  const style = f.italic ? 'italic' : 'normal';
  if (f.serif) {
    const w = Math.min(700, Math.max(400, rawWeight));
    return `@fontsource/lora/files/lora-latin-${w}-${style}.woff`;
  }
  const w = Math.min(900, Math.max(300, rawWeight));
  return `@fontsource/figtree/files/figtree-latin-${w}-${style}.woff`;
}

export async function typesetter(root = process.cwd()) {
  // @ts-ignore opentype.js has no bundled .d.ts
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

  const width = (str: string, size: number, o: Face & { tracking?: number } = {}) => {
    const f = font(o);
    const ls = o.tracking ?? 0;
    return f ? f.getAdvanceWidth(str, size, { letterSpacing: ls }) - ls * size : str.length * size * 0.54;
  };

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
      const family = o.serif ? "Georgia, 'DejaVu Serif', serif" : "Arial, Helvetica, sans-serif";
      return `<text x="${x}" y="${y}" font-family="${family}" font-size="${+s.toFixed(2)}" font-weight="${o.weight ?? 400}"${o.italic ? ' font-style="italic"' : ''}${o.tracking ? ` letter-spacing="${o.tracking}em"` : ''}${o.anchor && o.anchor !== 'start' ? ` text-anchor="${o.anchor}"` : ''}${paint}>${esc(str)}</text>`;
    }
    const x0 = o.anchor === 'middle' ? x - w / 2 : o.anchor === 'end' ? x - w : x;
    const d = f.getPath(str, x0, y, s, { letterSpacing: o.tracking ?? 0 }).toPathData(2);
    return `<path d="${d}"${paint}/>`;
  };

  return { ready: Boolean(ot && font({}) && font({ serif: true })), text, width };
}
