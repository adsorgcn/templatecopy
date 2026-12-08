// The drawing engine behind every product picture on the site.
//
// Each form is a potter's profile: half a cross-section, the shape a potter
// cuts into a wooden rib. From that one curve we draw a front view, a top
// view, a close-up of the glaze edge and a dimensioned section drawing.
// Colours come from CSS custom properties so the glaze can be swapped live:
//   --g  glaze   --ge glaze edge (where it breaks thin)   --gi inside
//   --c  raw clay
//   --h, --he, --hi  the incoming glaze while a dip is running
// Pure TypeScript, no DOM: used at build time and by the cart in the browser.

export const FORMS = [
  'bowl', 'shallow', 'plate', 'deep', 'mug', 'tumbler', 'cup',
  'carafe', 'jug', 'platter', 'jar', 'bud', 'moon', 'cylinder',
] as const;
export type Form = (typeof FORMS)[number];

export const CLAYS = ['buff', 'toasted', 'dark'] as const;
export type Clay = (typeof CLAYS)[number];
export const CLAY_COLOR: Record<Clay, string> = { buff: '#D5BD9A', toasted: '#B38D69', dark: '#6F5242' };
export const CLAY_NAME: Record<Clay, string> = {
  buff: 'Buff stoneware',
  toasted: 'Toasted stoneware',
  dark: 'Iron-rich dark stoneware',
};

type Pt = [number, number];

interface FormSpec {
  // [radius share of max radius, height share of total height], foot to rim
  p: Pt[];
  // height ÷ max radius when the product gives no dimensions
  aspect: number;
  // sine of the viewing angle in the front view
  tilt: number;
  open: boolean;
  // default glaze line, share of height
  line: number;
  wall?: number;
  handle?: { top: number; bottom: number; reach: number; thick: number };
  spout?: boolean;
  lid?: { h: number; knob: number; knobR: number };
}

const SPECS: Record<Form, FormSpec> = {
  bowl: { p: [[0.42, 0], [0.44, 0.08], [0.6, 0.22], [0.8, 0.48], [0.94, 0.8], [1, 1]], aspect: 0.93, tilt: 0.36, open: true, line: 0.15 },
  shallow: { p: [[0.4, 0], [0.41, 0.1], [0.7, 0.4], [0.94, 0.78], [1, 1]], aspect: 0.42, tilt: 0.46, open: true, line: 0.22 },
  plate: { p: [[0.41, 0], [0.42, 0.2], [0.72, 0.42], [0.93, 0.78], [1, 1]], aspect: 0.21, tilt: 0.56, open: true, line: 0.24, wall: 0.04 },
  deep: { p: [[0.4, 0], [0.41, 0.07], [0.6, 0.26], [0.86, 0.62], [0.98, 0.92], [1, 1]], aspect: 1.1, tilt: 0.32, open: true, line: 0.12 },
  mug: { p: [[0.88, 0], [0.9, 0.05], [0.97, 0.2], [1, 0.55], [0.98, 0.88], [1, 1]], aspect: 2.26, tilt: 0.22, open: true, line: 0.1, handle: { top: 0.8, bottom: 0.3, reach: 0.62, thick: 0.17 } },
  tumbler: { p: [[0.8, 0], [0.82, 0.06], [0.9, 0.3], [0.97, 0.7], [1, 1]], aspect: 2.6, tilt: 0.2, open: true, line: 0.42 },
  cup: { p: [[0.66, 0], [0.68, 0.08], [0.9, 0.34], [1, 0.72], [1, 1]], aspect: 1.8, tilt: 0.26, open: true, line: 0.13, handle: { top: 0.74, bottom: 0.36, reach: 0.5, thick: 0.16 } },
  carafe: { p: [[0.84, 0], [0.86, 0.03], [1, 0.18], [1, 0.46], [0.82, 0.63], [0.42, 0.78], [0.32, 0.92], [0.36, 1]], aspect: 5, tilt: 0.16, open: false, line: 0.06 },
  jug: { p: [[0.8, 0], [0.82, 0.04], [1, 0.3], [0.96, 0.63], [0.88, 0.87], [0.94, 1]], aspect: 3, tilt: 0.2, open: true, line: 0.08, spout: true, handle: { top: 0.88, bottom: 0.34, reach: 0.66, thick: 0.17 } },
  platter: { p: [[0.41, 0], [0.42, 0.14], [0.82, 0.46], [0.97, 0.86], [1, 1]], aspect: 0.24, tilt: 0.58, open: true, line: 0.24, wall: 0.035 },
  jar: { p: [[0.78, 0], [0.8, 0.05], [0.96, 0.3], [1, 0.55], [0.93, 0.78], [0.88, 0.85]], aspect: 3, tilt: 0.17, open: false, line: 0.07, lid: { h: 0.06, knob: 0.08, knobR: 0.18 } },
  bud: { p: [[0.5, 0], [0.52, 0.04], [0.92, 0.25], [1, 0.42], [0.6, 0.65], [0.2, 0.8], [0.17, 0.93], [0.21, 1]], aspect: 3.6, tilt: 0.15, open: false, line: 0.08 },
  moon: { p: [[0.38, 0], [0.4, 0.03], [0.76, 0.17], [0.98, 0.42], [0.92, 0.68], [0.55, 0.88], [0.27, 0.95], [0.3, 1]], aspect: 2.3, tilt: 0.15, open: false, line: 0.06 },
  cylinder: { p: [[0.93, 0], [0.95, 0.03], [0.98, 0.15], [0.98, 0.85], [0.96, 0.95], [1, 1]], aspect: 6.1, tilt: 0.16, open: false, line: 0.05 },
};

export const FORM_NAME: Record<Form, string> = {
  bowl: 'bowl', shallow: 'shallow dish', plate: 'plate', deep: 'deep bowl', mug: 'mug',
  tumbler: 'tumbler', cup: 'cup', carafe: 'carafe', jug: 'jug', platter: 'platter',
  jar: 'lidded jar', bud: 'bud vase', moon: 'round vase', cylinder: 'cylinder vase',
};

export interface GlazeColors {
  color: string;
  edge: string;
  inside: string;
}

/** CSS custom properties for one glaze on one clay body. */
export function glazeVars(g: GlazeColors, clay: Clay | string = 'buff'): string {
  const c = (CLAY_COLOR as Record<string, string>)[clay] ?? clay;
  return `--g:${g.color};--ge:${g.edge};--gi:${g.inside};--c:${c};--h:${g.color};--he:${g.edge};--hi:${g.inside}`;
}

// ── small helpers ─────────────────────────────────────────────────────────────
const f = (x: number) => (Math.round(x * 10) / 10).toString();

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed: string) {
  let a = hash(seed) || 1;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Catmull-Rom through the profile points so the wall reads as thrown, not drafted.
function smooth(pts: Pt[], per = 8): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? pts[i + 1];
    for (let j = 0; j < per; j++) {
      const t = j / per;
      const t2 = t * t;
      const t3 = t2 * t;
      const cr = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([cr(p0[0], p1[0], p2[0], p3[0]), cr(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

function radiusAt(prof: Pt[], y: number): number {
  for (let i = 0; i < prof.length - 1; i++) {
    const [r1, y1] = prof[i];
    const [r2, y2] = prof[i + 1];
    if (y >= y1 && y <= y2) return y2 === y1 ? r2 : r1 + ((r2 - r1) * (y - y1)) / (y2 - y1);
  }
  return y < prof[0][1] ? prof[0][0] : prof[prof.length - 1][0];
}

const ellipse = (cx: number, cy: number, rx: number, ry: number, extra = '') =>
  `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(Math.max(rx, 0.1))}" ry="${f(Math.max(ry, 0.1))}"${extra}/>`;

// Closed sub-paths, all wound the same way (counter-clockwise on screen).
const ellipsePath = (cx: number, cy: number, rx: number, ry: number) =>
  `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(Math.max(ry, 0.1))} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(Math.max(ry, 0.1))} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`;
const rectPath = (x: number, y: number, w: number, h: number) =>
  `M${f(x)} ${f(y)}L${f(x)} ${f(y + h)}L${f(x + w)} ${f(y + h)}L${f(x + w)} ${f(y)}Z`;

// Upper (back) or lower (front) half of an ellipse as an open path.
const halfArc = (cx: number, cy: number, rx: number, ry: number, front: boolean) =>
  `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 0 ${front ? 0 : 1} ${f(cx + rx)} ${f(cy)}`;

/** The wavy curtain used by the dip animation. level = y of the curtain's lower edge. */
export function curtainPath(level: number, phase = 0, amp = 6): string {
  let d = `M-60 -60L460 -60L460 ${f(level)}`;
  for (let x = 460; x >= -60; x -= 16) {
    const y = level + Math.sin(x * 0.043 + phase) * amp + Math.sin(x * 0.117 - phase * 1.7) * amp * 0.45;
    d += `L${x} ${f(y)}`;
  }
  return d + 'Z';
}

export type View = 'front' | 'top' | 'detail' | 'section';

export interface DrawOptions {
  form: Form;
  uid: string;
  view?: View;
  /** seeds speckle and drips so each product keeps its own marks */
  seed?: string;
  /** glaze line override, share of height */
  line?: number;
  /** real size in mm; sets proportions and the section dimensions */
  dims?: { height: number; width: number };
  label?: string;
  grain?: boolean;
  /** inline CSS variables (for drawings that are not inside a glaze scope) */
  vars?: string;
  className?: string;
}

interface Geometry {
  spec: FormSpec;
  prof: Pt[]; // [r, y] in units of max radius
  H: number; // body height (incl. lid) in units of max radius
  Hb: number; // height of the body without lid
  wall: number;
}

function geometry(form: Form, dims?: { height: number; width: number }): Geometry {
  const spec = SPECS[form];
  const aspect = dims ? dims.height / (dims.width / 2) : spec.aspect;
  const lidShare = spec.lid ? spec.lid.h + spec.lid.knob : 0;
  const bodyTop = spec.p[spec.p.length - 1][1];
  const prof = smooth(spec.p).map(([r, y]) => [r, y * aspect] as Pt);
  return {
    spec,
    prof,
    H: (bodyTop + lidShare) * aspect,
    Hb: bodyTop * aspect,
    wall: spec.wall ?? 0.06,
  };
}

function svgOpen(o: DrawOptions, viewBox: string, hidden = false) {
  const label = o.label ?? `Drawing of a stoneware ${FORM_NAME[o.form]}`;
  const a11y = hidden ? 'aria-hidden="true" focusable="false"' : `role="img" aria-label="${label.replace(/"/g, '&quot;')}"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" class="pot ${o.className ?? ''}" ${a11y}${o.vars ? ` style="${o.vars}"` : ''} data-pot="${o.form}">`;
}

function grainFilter(id: string, seed: number) {
  return `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="${seed % 97}" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.16 0 0 0 0 0.11 0 0 0 0 0.08 0 0 0 0.55 -0.2"/><feComposite in2="SourceGraphic" operator="in"/></filter>`;
}

// ── front view (also used, cropped, for the detail view) ─────────────────────
function front(o: DrawOptions, crop: boolean, hidden: boolean): string {
  const g = geometry(o.form, o.dims);
  const { spec, prof, H, Hb, wall } = g;
  const u = o.uid;
  const rand = rng(o.seed ?? o.form);
  const sin = spec.tilt;
  const cos = Math.sqrt(1 - sin * sin);
  const reach = spec.handle?.reach ?? 0;
  const spoutX = spec.spout ? 0.2 : 0;
  const lid = spec.lid;
  const rTop = prof[prof.length - 1][0];
  const rLid = rTop + 0.05;

  // vertical extent in radius units (screen-up positive)
  let topExt = -Infinity;
  let botExt = Infinity;
  for (const [r, y] of prof) {
    topExt = Math.max(topExt, y * cos + r * sin);
    botExt = Math.min(botExt, y * cos - r * sin);
  }
  if (lid) topExt = Math.max(topExt, H * cos + lid.knobR * sin, Hb * cos + rLid * sin);
  const s = Math.min(292 / (2 + reach + spoutX), 268 / (topExt - botExt));
  const cx = 200 + ((spoutX - reach) * s) / 2;
  const baseY = 340 + botExt * s;
  const Y = (y: number) => baseY - y * cos * s;
  const r0 = prof[0][0];
  const r0Shape = r0;

  // silhouette: the envelope of the circles that make up the pot, seen at an
  // angle. For each station the outline touches its ellipse where
  // sin(theta) = tan(view angle) * dr/dy. One nonzero path, every sub-path
  // wound the same way so they add up instead of cancelling.
  const tan = sin / cos;
  const right: string[] = [];
  const left: string[] = [];
  let body = '';
  prof.forEach(([r, y], i) => {
    const a = prof[Math.max(0, i - 1)];
    const b = prof[Math.min(prof.length - 1, i + 1)];
    const dy = b[1] - a[1];
    const sn = dy > 1e-6 ? (tan * (b[0] - a[0])) / dy : 2;
    if (Math.abs(sn) <= 1) {
      const dx = r * s * Math.sqrt(1 - sn * sn);
      const yy = Y(y) + r * s * sin * sn;
      right.push(`${f(cx + dx)} ${f(yy)}`);
      left.unshift(`${f(cx - dx)} ${f(yy)}`);
    } else {
      body += ellipsePath(cx, Y(y), r * s, r * s * sin);
    }
  });
  if (right.length > 1) body = `M${right.join('L')}L${left.join('L')}Z` + body;
  body += ellipsePath(cx, Y(0), r0Shape * s, r0Shape * s * sin) + ellipsePath(cx, Y(Hb), rTop * s, rTop * s * sin);
  if (lid) {
    const y1 = Hb;
    const y2 = Hb + (H - Hb) * (lid.h / (lid.h + lid.knob));
    const kr = lid.knobR;
    body +=
      ellipsePath(cx, Y(y1), rLid * s, rLid * s * sin) +
      rectPath(cx - rLid * s, Y(y2), rLid * 2 * s, Y(y1) - Y(y2)) +
      ellipsePath(cx, Y(y2), rLid * 0.97 * s, rLid * 0.97 * s * sin) +
      rectPath(cx - kr * s, Y(H), kr * 2 * s, Y(y2) - Y(H)) +
      ellipsePath(cx, Y(H), kr * s, kr * s * sin);
  }
  const union = `<path d="${body}" clip-rule="nonzero"/>`;
  let spout = '';
  if (spec.spout) {
    const ry = Y(Hb);
    const rx = cx - rTop * s;
    const d = `M${f(rx + 10)} ${f(ry - 2)}C${f(rx - 4)} ${f(ry - 6)} ${f(rx - 16)} ${f(ry - 14)} ${f(rx - spoutX * s)} ${f(ry - 16)}C${f(rx - 12)} ${f(ry - 2)} ${f(rx - 6)} ${f(ry + 8)} ${f(rx + 6)} ${f(ry + rTop * s * sin * 0.7)}Z`;
    spout =
      `<path d="${d}" style="fill:var(--ge)"/><g clip-path="url(#${u}-k)"><path d="${d}" style="fill:var(--he)"/></g>` +
      `<path d="${d}" fill="#fff" fill-opacity=".12"/>`;
  }

  // glaze region: everything above a wavy line round the pot
  const gl = (o.line ?? spec.line) * Hb;
  const rg = radiusAt(prof, gl) + 0.01;
  const gy = Y(gl);
  const grx = rg * s;
  const gry = grx * sin;
  const drips = Array.from({ length: 2 + Math.floor(rand() * 2) }, () => ({
    x: cx + (rand() * 1.4 - 0.7) * grx,
    d: 4 + rand() * 9,
    w: 2.6 + rand() * 2.2,
  }));
  const ph1 = rand() * 6;
  const ph2 = rand() * 6;
  const pts: string[] = [];
  for (let x = -60; x <= 460; x += 3) {
    const dx = (x - cx) / grx;
    let y = gy + (Math.abs(dx) < 1 ? gry * Math.sqrt(1 - dx * dx) : 0);
    y += Math.sin(x * 0.08 + ph1) * 1.5 + Math.sin(x * 0.21 + ph2) * 0.8;
    for (const dr of drips) y += dr.d * Math.exp(-(((x - dr.x) / dr.w) ** 2));
    pts.push(`${f(x)} ${f(y)}`);
  }
  const glazeRegion = `<path d="M-60 -80L${pts.join('L')}L460 -80Z"/>`;

  // shading, edge break, rings
  const bx1 = cx - s * 1.02;
  const bx2 = cx + s * 1.02;
  const rimTopY = Y(Hb) - rTop * s * sin;
  const edgeBand = Math.max(14, Hb * cos * s * 0.16);

  const fillLayer = (v: 'g' | 'h') =>
    `<rect x="-60" y="-60" width="520" height="520" fill="var(--${v})"/>` +
    `<rect x="-60" y="${f(rimTopY - 4)}" width="520" height="${f(edgeBand + 8)}" fill="url(#${u}-e${v})"/>`;

  let rings = '';
  const ringCount = Hb * cos * s > 60 ? 4 + Math.floor(rand() * 3) : 2;
  for (let i = 0; i < ringCount; i++) {
    const yy = gl + (Hb - gl) * (0.18 + (0.7 * (i + rand() * 0.6)) / ringCount);
    const rr = radiusAt(prof, yy) * s;
    rings += `<path d="${halfArc(cx, Y(yy), rr, rr * sin, true)}" fill="none" stroke="#2a1d15" stroke-opacity="${f(0.05 + rand() * 0.05)}" stroke-width="0.8"/>`;
  }

  let specks = '';
  const n = 46 + Math.floor(rand() * 30);
  for (let i = 0; i < n; i++) {
    const x = cx + (rand() * 2 - 1) * s;
    const y = rimTopY - 10 + rand() * (baseY + r0 * s * sin - rimTopY + 10);
    specks += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(0.45 + rand() * 0.95)}" fill="#2a1d15" fill-opacity="${f(0.25 + rand() * 0.35)}"/>`;
  }

  // handle (drawn first so the wall overlaps the joins)
  let handle = '';
  if (spec.handle) {
    const hd = spec.handle;
    const yt = Hb * hd.top;
    const yb = Hb * hd.bottom;
    const xt = cx + radiusAt(prof, yt) * s - 4;
    const xb = cx + radiusAt(prof, yb) * s - 4;
    const out = hd.reach * s;
    const d = `M${f(xt)} ${f(Y(yt))}C${f(xt + out * 1.3)} ${f(Y(yt) - Hb * cos * s * 0.05)} ${f(xb + out * 1.15)} ${f(Y(yb) + Hb * cos * s * 0.04)} ${f(xb)} ${f(Y(yb))}`;
    const w = hd.thick * s;
    handle =
      `<path d="${d}" fill="none" stroke="#2a1d15" stroke-opacity=".16" stroke-width="${f(w + 2.5)}" stroke-linecap="round" transform="translate(1.5 2)"/>` +
      `<path d="${d}" fill="none" style="stroke:var(--g)" stroke-width="${f(w)}" stroke-linecap="round"/>` +
      `<g clip-path="url(#${u}-k)"><path d="${d}" fill="none" style="stroke:var(--h)" stroke-width="${f(w)}" stroke-linecap="round"/></g>` +
      `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="${f(w * 0.28)}" stroke-linecap="round" transform="translate(-1 -1.5)"/>`;
  }

  // inside (open forms) or the opening (closed forms)
  const mouthY = Y(Hb);
  const rIn = Math.max(rTop - wall, 0.02);
  let top = '';
  if (spec.open) {
    const floorY = Y(Math.min(wall * 1.2, Hb * 0.3));
    const fr = Math.max(r0 - wall, 0.1) * s;
    let inRings = '';
    for (const t of [0.35, 0.58, 0.8]) {
      const yy = Hb * t;
      const rr = Math.max(radiusAt(prof, yy) - wall, 0.05) * s;
      inRings += `<path d="${halfArc(cx, Y(yy), rr, rr * sin, false)}" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="0.9"/>`;
    }
    const inner = (v: 'g' | 'h') =>
      `<rect x="-60" y="-60" width="520" height="520" fill="var(--${v}i)"/>` +
      ellipse(cx, floorY, fr * 1.25, fr * 1.25 * sin, ` fill="var(--${v})" fill-opacity=".55"`);
    top =
      `<g clip-path="url(#${u}-m)">${inner('g')}<g clip-path="url(#${u}-k)">${inner('h')}</g>` +
      ellipse(cx, floorY, fr, fr * sin, ` fill="#2a1d15" fill-opacity=".16"`) +
      inRings +
      `<rect x="-60" y="-60" width="520" height="520" fill="url(#${u}-in)"/></g>` +
      `<path d="M${f(cx - rTop * s)} ${f(mouthY)}a${f(rTop * s)} ${f(rTop * s * sin)} 0 1 0 ${f(rTop * 2 * s)} 0a${f(rTop * s)} ${f(rTop * s * sin)} 0 1 0 ${f(-rTop * 2 * s)} 0ZM${f(cx - rIn * s)} ${f(mouthY)}a${f(rIn * s)} ${f(rIn * s * sin)} 0 1 1 ${f(rIn * 2 * s)} 0a${f(rIn * s)} ${f(rIn * s * sin)} 0 1 1 ${f(-rIn * 2 * s)} 0Z" fill-rule="evenodd" style="fill:var(--ge)"/>` +
      `<g clip-path="url(#${u}-k)"><path d="M${f(cx - rTop * s)} ${f(mouthY)}a${f(rTop * s)} ${f(rTop * s * sin)} 0 1 0 ${f(rTop * 2 * s)} 0a${f(rTop * s)} ${f(rTop * s * sin)} 0 1 0 ${f(-rTop * 2 * s)} 0ZM${f(cx - rIn * s)} ${f(mouthY)}a${f(rIn * s)} ${f(rIn * s * sin)} 0 1 1 ${f(rIn * 2 * s)} 0a${f(rIn * s)} ${f(rIn * s * sin)} 0 1 1 ${f(-rIn * 2 * s)} 0Z" fill-rule="evenodd" style="fill:var(--he)"/></g>`;
  } else if (!lid) {
    const hole = Math.max(rTop - wall * 1.4, 0.04) * s;
    top =
      ellipse(cx, mouthY, rTop * s, rTop * s * sin, ` style="fill:var(--ge)"`) +
      `<g clip-path="url(#${u}-k)">${ellipse(cx, mouthY, rTop * s, rTop * s * sin, ` style="fill:var(--he)"`)}</g>` +
      ellipse(cx, mouthY + 0.4, hole, hole * sin, ` fill="#1c130d" fill-opacity=".82"`);
  } else {
    const y2 = Hb + (H - Hb) * (lid.h / (lid.h + lid.knob));
    top =
      `<path d="${halfArc(cx, Y(Hb), rLid * s, rLid * s * sin, true)}" fill="none" stroke="#2a1d15" stroke-opacity=".35" stroke-width="1.4"/>` +
      ellipse(cx, Y(y2), rLid * 0.97 * s, rLid * 0.97 * s * sin, ` fill="#fff" fill-opacity=".1"`) +
      ellipse(cx, Y(H), lid.knobR * s, lid.knobR * s * sin, ` fill="#fff" fill-opacity=".14"`);
  }

  const shadowRx = Math.max(...prof.map(([r]) => r)) * s * 0.95;
  const footRx = r0 * s;

  let vb = '0 0 400 400';
  if (crop) {
    const size = Math.min(Math.max(grx * 0.95, 96), 170);
    const fx = cx + grx * 0.5;
    const fy = gy + gry * 0.55;
    vb = `${f(fx - size / 2)} ${f(fy - size * 0.58)} ${f(size)} ${f(size)}`;
  }

  return (
    svgOpen(o, vb, hidden) +
    `<defs>` +
    `<clipPath id="${u}-b">${union}</clipPath>` +
    `<clipPath id="${u}-l">${glazeRegion}</clipPath>` +
    `<clipPath id="${u}-k"><path data-curtain="" d="M0 0Z"/></clipPath>` +
    (spec.open ? `<clipPath id="${u}-m">${ellipse(cx, mouthY, rIn * s, rIn * s * sin)}</clipPath>` : '') +
    `<linearGradient id="${u}-sh" gradientUnits="userSpaceOnUse" x1="${f(bx1)}" x2="${f(bx2)}" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".24" stop-color="#fff" stop-opacity=".05"/><stop offset=".56" stop-color="#2a1d15" stop-opacity="0"/><stop offset=".86" stop-color="#2a1d15" stop-opacity=".2"/><stop offset="1" stop-color="#2a1d15" stop-opacity=".34"/></linearGradient>` +
    `<linearGradient id="${u}-eg" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${f(rimTopY)}" y2="${f(rimTopY + edgeBand)}"><stop offset="0" style="stop-color:var(--ge);stop-opacity:.95"/><stop offset="1" style="stop-color:var(--ge);stop-opacity:0"/></linearGradient>` +
    `<linearGradient id="${u}-eh" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${f(rimTopY)}" y2="${f(rimTopY + edgeBand)}"><stop offset="0" style="stop-color:var(--he);stop-opacity:.95"/><stop offset="1" style="stop-color:var(--he);stop-opacity:0"/></linearGradient>` +
    `<linearGradient id="${u}-in" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${f(mouthY - rIn * s * sin)}" y2="${f(mouthY + rIn * s * sin)}"><stop offset="0" stop-color="#2a1d15" stop-opacity=".3"/><stop offset=".3" stop-color="#2a1d15" stop-opacity=".04"/><stop offset=".75" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity=".14"/></linearGradient>` +
    `<radialGradient id="${u}-sd"><stop offset="0" stop-color="#2a1d15" stop-opacity=".26"/><stop offset="1" stop-color="#2a1d15" stop-opacity="0"/></radialGradient>` +
    (o.grain !== false ? grainFilter(`${u}-n`, hash(u)) : '') +
    `</defs>` +
    ellipse(cx + s * 0.06, baseY + 3, shadowRx * 1.08, shadowRx * sin * 1.05 + 6, ` fill="url(#${u}-sd)"`) +
    ellipse(cx, baseY + 1, footRx * 1.04, footRx * sin + 1.5, ` fill="#2a1d15" fill-opacity=".22"`) +
    handle +
    `<g clip-path="url(#${u}-b)">` +
    `<rect x="-60" y="-60" width="520" height="520" fill="var(--c)"/>` +
    `<g clip-path="url(#${u}-l)">${fillLayer('g')}<g clip-path="url(#${u}-k)">${fillLayer('h')}</g></g>` +
    rings +
    specks +
    `<rect x="-60" y="-60" width="520" height="520" fill="url(#${u}-sh)"/>` +
    (o.grain !== false ? `<rect x="${f(bx1)}" y="${f(rimTopY - 30)}" width="${f(bx2 - bx1)}" height="${f(baseY - rimTopY + 60)}" filter="url(#${u}-n)"/>` : '') +
    `</g>` +
    top +
    spout +
    `</svg>`
  );
}

// ── top view ──────────────────────────────────────────────────────────────────
function topView(o: DrawOptions, hidden: boolean): string {
  const g = geometry(o.form, o.dims);
  const { spec, prof, wall } = g;
  const u = o.uid;
  const rand = rng((o.seed ?? o.form) + 'top');
  const reach = spec.handle?.reach ?? 0;
  const s = 150 / (1 + reach * 0.55);
  const cx = 200 - (reach * s) / 3;
  const cy = 200;
  const rMax = Math.max(...prof.map(([r]) => r));
  const rTop = prof[prof.length - 1][0];
  const r0 = prof[0][0];

  const disc = (v: 'g' | 'h') => {
    let out = '';
    if (spec.handle) {
      const x1 = cx + rTop * s * 0.92;
      const x2 = cx + (rMax + reach * 0.88) * s;
      out += `<path d="M${f(x1)} ${cy}L${f(x2)} ${cy}" style="stroke:var(--${v})" stroke-width="${f(spec.handle.thick * s)}" stroke-linecap="round"/>`;
    }
    if (spec.spout) {
      const x = cx - rTop * s;
      out += `<path d="M${f(x + 6)} ${cy - 22}Q${f(x - 26)} ${cy} ${f(x + 6)} ${cy + 22}Z" style="fill:var(--${v})"/>`;
    }
    out += `<circle cx="${f(cx)}" cy="${cy}" r="${f(rMax * s)}" style="fill:var(--${v})"/>`;
    if (spec.open) {
      out += `<circle cx="${f(cx)}" cy="${cy}" r="${f(rTop * s)}" style="fill:var(--${v}e)"/>`;
      out += `<circle cx="${f(cx)}" cy="${cy}" r="${f((rTop - wall) * s)}" style="fill:var(--${v}i)"/>`;
    } else if (spec.lid) {
      out += `<circle cx="${f(cx)}" cy="${cy}" r="${f((rTop + 0.05) * s)}" style="fill:var(--${v})"/>`;
    } else {
      out += `<circle cx="${f(cx)}" cy="${cy}" r="${f(rTop * s)}" style="fill:var(--${v}e)"/>`;
    }
    return out;
  };

  let detail = '';
  if (spec.open) {
    const fr = Math.max(r0 - wall, 0.12) * s;
    detail += `<circle cx="${f(cx)}" cy="${cy}" r="${f(fr)}" fill="#2a1d15" fill-opacity=".14"/>`;
    for (let i = 0; i < 4; i++) {
      const rr = fr + (((rTop - wall) * s - fr) * (i + 0.6 + rand() * 0.3)) / 4.4;
      detail += `<circle cx="${f(cx)}" cy="${cy}" r="${f(rr)}" fill="none" stroke="#fff" stroke-opacity="${f(0.07 + rand() * 0.06)}" stroke-width="1"/>`;
    }
    detail += `<circle cx="${f(cx)}" cy="${cy}" r="${f((rTop - wall) * s)}" fill="url(#${u}-ti)"/>`;
  } else if (spec.lid) {
    const kr = spec.lid.knobR * s;
    detail += `<circle cx="${f(cx)}" cy="${cy}" r="${f((rTop + 0.05) * s)}" fill="none" stroke="#2a1d15" stroke-opacity=".3" stroke-width="1.5"/>`;
    detail += `<circle cx="${f(cx + 1.5)}" cy="${cy + 2}" r="${f(kr)}" fill="#2a1d15" fill-opacity=".2"/><circle cx="${f(cx)}" cy="${cy}" r="${f(kr)}" style="fill:var(--g)"/><circle cx="${f(cx - kr * 0.25)}" cy="${f(cy - kr * 0.25)}" r="${f(kr * 0.5)}" fill="#fff" fill-opacity=".16"/>`;
  } else {
    const hole = Math.max(rTop - wall * 1.4, 0.04) * s;
    detail += `<circle cx="${f(cx)}" cy="${cy}" r="${f(hole)}" fill="#1c130d" fill-opacity=".85"/>`;
    for (let i = 1; i <= 3; i++) {
      const rr = rTop * s + ((rMax - rTop) * s * i) / 3.4;
      detail += `<circle cx="${f(cx)}" cy="${cy}" r="${f(rr)}" fill="none" stroke="#2a1d15" stroke-opacity=".07" stroke-width="1"/>`;
    }
  }

  let specks = '';
  for (let i = 0; i < 60; i++) {
    const a = rand() * Math.PI * 2;
    const rr = Math.sqrt(rand()) * rMax * s;
    specks += `<circle cx="${f(cx + Math.cos(a) * rr)}" cy="${f(cy + Math.sin(a) * rr)}" r="${f(0.45 + rand())}" fill="#2a1d15" fill-opacity="${f(0.22 + rand() * 0.3)}"/>`;
  }

  return (
    svgOpen(o, '0 0 400 400', hidden) +
    `<defs><clipPath id="${u}-k"><path data-curtain="" d="M0 0Z"/></clipPath>` +
    `<radialGradient id="${u}-ti"><stop offset=".55" stop-color="#2a1d15" stop-opacity="0"/><stop offset="1" stop-color="#2a1d15" stop-opacity=".18"/></radialGradient>` +
    `<radialGradient id="${u}-tl" cx=".32" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a1d15" stop-opacity=".18"/></radialGradient>` +
    `<radialGradient id="${u}-ts"><stop offset=".7" stop-color="#2a1d15" stop-opacity=".2"/><stop offset="1" stop-color="#2a1d15" stop-opacity="0"/></radialGradient>` +
    `</defs>` +
    `<circle cx="${f(cx + 9)}" cy="${cy + 12}" r="${f(rMax * s * 1.06)}" fill="url(#${u}-ts)"/>` +
    disc('g') +
    `<g clip-path="url(#${u}-k)">${disc('h')}</g>` +
    detail +
    specks +
    `<circle cx="${f(cx)}" cy="${cy}" r="${f(rMax * s)}" fill="url(#${u}-tl)"/>` +
    `</svg>`
  );
}

// ── section drawing ───────────────────────────────────────────────────────────
function section(o: DrawOptions, hidden: boolean): string {
  const g = geometry(o.form, o.dims);
  const { spec, prof, H, Hb, wall } = g;
  const u = o.uid;
  const rMax = Math.max(...prof.map(([r]) => r));
  const s = Math.min(232 / (2 * rMax + (spec.handle ? spec.handle.reach : 0)), 262 / H);
  const cx = 200 + (spec.handle ? (spec.handle.reach * s) / 2 : 0) - 6;
  const base = 334;
  const X = (r: number) => cx + r * s;
  const Y = (y: number) => base - y * s;
  const r0 = prof[0][0];
  const rTop = prof[prof.length - 1][0];
  const floorT = Math.min(wall * 1.5, Hb * 0.35);
  const recess = Math.min(wall * 0.6, floorT * 0.5);
  const footW = Math.min(wall * 1.3, r0 * 0.4);

  const outer = prof.map(([r, y]) => `${f(X(r))} ${f(Y(y))}`);
  const inner = [...prof]
    .reverse()
    .filter(([, y]) => y > floorT)
    .map(([r, y]) => `${f(X(Math.max(r - wall, 0.01)))} ${f(Y(Math.min(y, Hb - 0.0001)))}`);
  const sectionPath =
    `M${f(X(0))} ${f(Y(recess))}L${f(X(r0 - footW))} ${f(Y(recess))}L${f(X(r0 - footW))} ${f(Y(0))}L` +
    outer.join('L') +
    `L${inner.join('L')}L${f(X(0))} ${f(Y(floorT))}Z`;
  const leftOuter = prof.map(([r, y]) => `${f(cx - r * s)} ${f(Y(y))}`).join('L');
  const leftInner = prof
    .filter(([, y]) => y > floorT)
    .map(([r, y]) => `${f(cx - Math.max(r - wall, 0.01) * s)} ${f(Y(y))}`)
    .join('L');

  let lidSec = '';
  if (spec.lid) {
    const y2 = Hb + (H - Hb) * (spec.lid.h / (spec.lid.h + spec.lid.knob));
    const rl = rTop + 0.05;
    const kr = spec.lid.knobR;
    lidSec =
      `<path d="M${f(X(0))} ${f(Y(Hb + 0.01))}L${f(X(rl))} ${f(Y(Hb + 0.01))}L${f(X(rl))} ${f(Y(y2))}L${f(X(kr))} ${f(Y(y2))}L${f(X(kr))} ${f(Y(H))}L${f(X(0))} ${f(Y(H))}Z" fill="url(#${u}-ht)" stroke="currentColor" stroke-width="1.2"/>` +
      `<path d="M${f(X(rTop - wall))} ${f(Y(Hb + 0.01))}L${f(X(rTop - wall))} ${f(Y(Hb - wall * 1.5))}" stroke="currentColor" stroke-width="1.2"/>` +
      `<path d="M${f(cx - rl * s)} ${f(Y(Hb + 0.01))}L${f(cx - rl * s)} ${f(Y(y2))}L${f(cx - kr * s)} ${f(Y(y2))}L${f(cx - kr * s)} ${f(Y(H))}L${f(cx)} ${f(Y(H))}" fill="none" stroke="currentColor" stroke-width="1.2"/>`;
  }

  let handleSec = '';
  if (spec.handle) {
    const hd = spec.handle;
    const yt = Hb * hd.top;
    const yb = Hb * hd.bottom;
    const xt = cx - radiusAt(prof, yt) * s;
    const xb = cx - radiusAt(prof, yb) * s;
    const out = hd.reach * s;
    const t = hd.thick * s;
    handleSec =
      `<path d="M${f(xt)} ${f(Y(yt) - t / 2)}C${f(xt - out * 1.35)} ${f(Y(yt) - t)} ${f(xb - out * 1.2)} ${f(Y(yb) + t)} ${f(xb)} ${f(Y(yb) + t / 2)}" fill="none" stroke="currentColor" stroke-width="1.2"/>` +
      `<path d="M${f(xt)} ${f(Y(yt) + t / 2)}C${f(xt - out * 0.95)} ${f(Y(yt))} ${f(xb - out * 0.85)} ${f(Y(yb))} ${f(xb)} ${f(Y(yb) - t / 2)}" fill="none" stroke="currentColor" stroke-width="1.2"/>`;
  }

  // dimensions
  const dims = o.dims;
  let dimSvg = '';
  const tick = (x: number, y: number) => `<path d="M${f(x - 4)} ${f(y + 4)}L${f(x + 4)} ${f(y - 4)}" stroke="currentColor" stroke-width="1.2"/>`;
  const label = (x: number, y: number, text: string, rot = false) =>
    `<text x="${f(x)}" y="${f(y)}" ${rot ? `transform="rotate(-90 ${f(x)} ${f(y)})" ` : ''}text-anchor="middle" font-size="11" letter-spacing=".08em" fill="currentColor" style="font-family:var(--font-sans);font-variant-numeric:tabular-nums">${text}</text>`;
  const dx = X(rMax) + 30;
  dimSvg +=
    `<path d="M${f(X(rTop) + 6)} ${f(Y(H))}L${f(dx + 6)} ${f(Y(H))}M${f(X(r0) + 6)} ${f(Y(0))}L${f(dx + 6)} ${f(Y(0))}" stroke="currentColor" stroke-opacity=".45" stroke-width=".8"/>` +
    `<path d="M${f(dx)} ${f(Y(0))}L${f(dx)} ${f(Y(H))}" stroke="currentColor" stroke-width="1"/>` +
    tick(dx, Y(0)) +
    tick(dx, Y(H)) +
    (dims ? label(dx + 14, (Y(0) + Y(H)) / 2, `H ${Math.round(dims.height)} MM`, true) : label(dx + 14, (Y(0) + Y(H)) / 2, 'HEIGHT', true));
  const ty = Y(H) - 22;
  const rimMm = dims ? Math.round(dims.width * rTop) : 0;
  const footMm = dims ? Math.round(dims.width * r0) : 0;
  dimSvg +=
    `<path d="M${f(cx - rTop * s)} ${f(ty)}L${f(X(rTop))} ${f(ty)}" stroke="currentColor" stroke-width="1"/>` +
    tick(cx - rTop * s, ty) +
    tick(X(rTop), ty) +
    `<path d="M${f(cx - rTop * s)} ${f(ty - 5)}L${f(cx - rTop * s)} ${f(Y(H) - 4)}M${f(X(rTop))} ${f(ty - 5)}L${f(X(rTop))} ${f(Y(H) - 4)}" stroke="currentColor" stroke-opacity=".45" stroke-width=".8"/>` +
    label(cx, ty - 8, dims ? `Ø ${rimMm} MM` : 'RIM');
  const by = base + 24;
  dimSvg +=
    `<path d="M${f(cx - r0 * s)} ${f(by)}L${f(X(r0))} ${f(by)}" stroke="currentColor" stroke-width="1"/>` +
    tick(cx - r0 * s, by) +
    tick(X(r0), by) +
    label(cx, by + 17, dims ? `FOOT Ø ${footMm}` : 'FOOT');

  return (
    svgOpen(o, '0 0 400 400', hidden) +
    `<defs><pattern id="${u}-ht" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V6" stroke="currentColor" stroke-width="1" stroke-opacity=".55"/></pattern></defs>` +
    `<path d="M${f(cx)} ${f(Y(H) - 40)}V${f(base + 12)}" stroke="#9e421c" stroke-width="1" stroke-dasharray="12 3 2 3"/>` +
    `<path d="M${f(cx - rMax * s - 34)} ${f(base)}H${f(X(rMax) + 18)}" stroke="currentColor" stroke-opacity=".3" stroke-width="1"/>` +
    `<path d="M${leftOuter}" fill="none" stroke="currentColor" stroke-width="1.2"/>` +
    `<path d="M${f(cx - r0 * s)} ${f(Y(0))}L${f(cx)} ${f(Y(0))}" stroke="currentColor" stroke-width="1.2"/>` +
    `<path d="M${leftInner}" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width=".9" stroke-dasharray="4 3"/>` +
    handleSec +
    `<path d="${sectionPath}" fill="url(#${u}-ht)" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>` +
    lidSec +
    dimSvg +
    `<text x="24" y="384" font-size="10" letter-spacing=".14em" fill="currentColor" fill-opacity=".7" style="font-family:var(--font-sans)">SECTION A–A · ${dims ? 'MM' : 'NOT TO SCALE'}</text>` +
    `</svg>`
  );
}

/** Returns a complete <svg> string for one view of one form. */
export function drawPot(o: DrawOptions, hidden = false): string {
  switch (o.view ?? 'front') {
    case 'top':
      return topView(o, hidden);
    case 'section':
      return section(o, hidden);
    case 'detail':
      return front(o, true, hidden);
    default:
      return front(o, false, hidden);
  }
}

/** A glaze test tile: the hanging tile potters dip to try a glaze. */
export function drawTile(uid: string, code: string, seed = code): string {
  const rand = rng(seed);
  let edge = 'M-2 66';
  for (let x = 0; x <= 64; x += 4) {
    const drip = Math.abs(x - 18 - rand() * 28) < 3 ? 5 + rand() * 6 : 0;
    edge += `L${x} ${f(64 + Math.sin(x * 0.4 + rand()) * 1.6 + drip)}`;
  }
  edge += 'L66 -2L-2 -2Z';
  let specks = '';
  for (let i = 0; i < 14; i++) {
    specks += `<circle cx="${f(4 + rand() * 52)}" cy="${f(4 + rand() * 76)}" r="${f(0.4 + rand() * 0.7)}" fill="#2a1d15" fill-opacity=".35"/>`;
  }
  return (
    `<svg viewBox="0 0 60 84" aria-hidden="true" focusable="false" class="tile-art">` +
    `<defs><clipPath id="${uid}-t"><path d="M6 0H54Q60 0 60 6V78Q60 84 54 84H6Q0 84 0 78V6Q0 0 6 0ZM30 7.5A4.5 4.5 0 1 0 30 16.5A4.5 4.5 0 1 0 30 7.5Z" clip-rule="evenodd" fill-rule="evenodd"/></clipPath>` +
    `<clipPath id="${uid}-d">${`<path d="${edge}"/>`}</clipPath><clipPath id="${uid}-k"><path data-curtain="" d="M0 0Z"/></clipPath>` +
    `<linearGradient id="${uid}-s" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a1d15" stop-opacity=".16"/></linearGradient></defs>` +
    `<g clip-path="url(#${uid}-t)"><rect width="60" height="84" fill="var(--c, #d5bd9a)"/>` +
    `<g clip-path="url(#${uid}-d)"><rect width="60" height="84" style="fill:var(--g)"/><rect width="60" height="10" y="0" style="fill:var(--ge)" opacity=".55"/></g>` +
    specks +
    `<rect width="60" height="84" fill="url(#${uid}-s)"/>` +
    `<text x="30" y="79" text-anchor="middle" font-size="7.5" letter-spacing=".1em" fill="#2a1d15" fill-opacity=".72" style="font-family:var(--font-sans);font-weight:600">${code}</text></g>` +
    `</svg>`
  );
}
