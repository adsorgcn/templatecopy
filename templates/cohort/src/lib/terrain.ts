// The trail-map motif, generated from data.
// - profile(): turns a course's chapter lengths into an elevation profile.
// - hill():    a topographic hill (contour rings) grown from a text seed.
// Same input → same drawing, so every course/teacher/post keeps its own terrain.

export function rng(seedText: string) {
  let h = 1779033703 ^ seedText.length;
  for (let i = 0; i < seedText.length; i++) {
    h = Math.imul(h ^ seedText.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

type Pt = [number, number];

/** Cubic segments through points ordered by x, without overshooting in x. */
function monotoneSegments(pts: Pt[]) {
  const n = pts.length;
  const secant: number[] = [];
  for (let i = 0; i < n - 1; i++) secant.push((pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0] || 1));
  const slope: number[] = pts.map((_, i) => {
    if (i === 0) return secant[0];
    if (i === n - 1) return secant[n - 2];
    const a = secant[i - 1];
    const b = secant[i];
    return a * b <= 0 ? 0 : (a + b) / 2;
  });
  const segs: { p0: Pt; c1: Pt; c2: Pt; p1: Pt }[] = [];
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    const dx = (x1 - x0) / 3;
    segs.push({ p0: pts[i], c1: [x0 + dx, y0 + slope[i] * dx], c2: [x1 - dx, y1 - slope[i + 1] * dx], p1: pts[i + 1] });
  }
  return segs;
}

const bez = (a: number, b: number, c: number, d: number, t: number) => {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
};

export interface Profile {
  width: number;
  height: number;
  line: string;
  area: string;
  /** one sub-path per chapter, for highlighting */
  legs: string[];
  /** chapter boundaries: start, between chapters, summit */
  waypoints: Pt[];
  /** dense polyline used to place markers along the line */
  samples: Pt[];
}

export function profile(
  minutes: number[],
  seed: string,
  { width = 1000, height = 200, padX = 14, top = 0.16, bottom = 0.84 } = {},
): Profile {
  const rand = rng(seed);
  const total = minutes.reduce((a, b) => a + b, 0) || 1;
  const innerW = width - padX * 2;
  const yTop = height * top;
  const yBottom = height * bottom;
  const climb = (f: number) => yBottom - (yBottom - yTop) * Math.pow(f, 0.8);

  // anchors: each chapter boundary, plus one or two bumps inside each chapter
  const anchors: { pt: Pt; boundary: boolean }[] = [];
  let acc = 0;
  minutes.forEach((m, i) => {
    const f0 = acc / total;
    const f1 = (acc + m) / total;
    if (i === 0) anchors.push({ pt: [padX, yBottom], boundary: true });
    const bumps = m / total > 0.2 ? 2 : 1;
    for (let b = 1; b <= bumps; b++) {
      const f = f0 + ((f1 - f0) * b) / (bumps + 1) + (rand() - 0.5) * (f1 - f0) * 0.2;
      const jitter = (rand() - 0.35) * height * 0.22;
      anchors.push({ pt: [padX + innerW * f, Math.min(yBottom, Math.max(yTop + height * 0.05, climb(f) - jitter))], boundary: false });
    }
    const isLast = i === minutes.length - 1;
    const yb = isLast ? yTop : Math.min(yBottom, climb(f1) + (rand() - 0.5) * height * 0.12);
    anchors.push({ pt: [padX + innerW * f1, yb], boundary: true });
    acc += m;
  });

  const pts = anchors.map((a) => a.pt);
  const segs = monotoneSegments(pts);
  const segPath = (s: (typeof segs)[number]) =>
    `C${r1(s.c1[0])} ${r1(s.c1[1])} ${r1(s.c2[0])} ${r1(s.c2[1])} ${r1(s.p1[0])} ${r1(s.p1[1])}`;

  const line = `M${r1(pts[0][0])} ${r1(pts[0][1])}` + segs.map(segPath).join('');
  const area = `${line}L${r1(width - padX)} ${height}L${r1(padX)} ${height}Z`;

  // legs: group segments between boundary anchors
  const legs: string[] = [];
  const waypoints: Pt[] = [pts[0]];
  let current = '';
  let start: Pt = pts[0];
  segs.forEach((s, i) => {
    if (!current) current = `M${r1(start[0])} ${r1(start[1])}`;
    current += segPath(s);
    if (anchors[i + 1].boundary) {
      legs.push(current);
      waypoints.push(s.p1);
      start = s.p1;
      current = '';
    }
  });

  const samples: Pt[] = [];
  segs.forEach((s, i) => {
    for (let k = i === 0 ? 0 : 1; k <= 10; k++) {
      const t = k / 10;
      samples.push([r1(bez(s.p0[0], s.c1[0], s.c2[0], s.p1[0], t)), r1(bez(s.p0[1], s.c1[1], s.c2[1], s.p1[1], t))]);
    }
  });

  return { width, height, line, area, legs, waypoints, samples };
}

/** y on the profile at a given x (linear between samples). */
export function yAt(samples: Pt[], x: number) {
  if (x <= samples[0][0]) return samples[0][1];
  for (let i = 1; i < samples.length; i++) {
    const [x1, y1] = samples[i];
    if (x <= x1) {
      const [x0, y0] = samples[i - 1];
      const t = (x - x0) / (x1 - x0 || 1);
      return y0 + (y1 - y0) * t;
    }
  }
  return samples[samples.length - 1][1];
}

/** compact number for path data: 0.5 → .5, -0.5 → -.5, 3.0 → 3 */
let DEC = 10;
function num(n: number) {
  const v = Math.round(n * DEC) / DEC;
  const s = String(Object.is(v, -0) ? 0 : v);
  return s.replace(/^(-?)0\./, '$1.');
}
/** join numbers with the fewest separators SVG path syntax allows */
function nums(list: number[]) {
  let out = '';
  let prevHasDot = false;
  for (const n of list) {
    const t = num(n);
    const glue = !out || t.startsWith('-') || (t.startsWith('.') && prevHasDot);
    out += glue ? t : ' ' + t;
    prevHasDot = t.includes('.');
  }
  return out;
}

function closedPath(pts: Pt[], decimals = 1) {
  DEC = 10 ** decimals;
  // Closed Catmull-Rom → cubic Bézier. Catmull-Rom tangents are symmetric,
  // so every segment after the first can use the short relative "s" command.
  const n = pts.length;
  const q = (v: number) => Math.round(v * DEC) / DEC;
  const P: Pt[] = pts.map(([x, y]) => [q(x), q(y)]);
  const tan = (i: number): Pt => {
    const a = P[(i - 1 + n) % n];
    const b = P[(i + 1) % n];
    return [(b[0] - a[0]) / 6, (b[1] - a[1]) / 6];
  };
  const t0 = tan(0);
  const t1 = tan(1);
  let d = 'M' + nums([P[0][0], P[0][1]]);
  d += 'C' + nums([P[0][0] + t0[0], P[0][1] + t0[1], P[1][0] - t1[0], P[1][1] - t1[1], P[1][0], P[1][1]]);
  for (let i = 1; i < n; i++) {
    const cur = P[i];
    const next = P[(i + 1) % n];
    const tn = tan((i + 1) % n);
    const c2: Pt = [q(next[0] - tn[0]), q(next[1] - tn[1])];
    d += 's' + nums([c2[0] - cur[0], c2[1] - cur[1], next[0] - cur[0], next[1] - cur[1]]);
  }
  return d + 'Z';
}

export interface Hill {
  rings: string[];
  summit: Pt;
}

/** Concentric contour rings around a summit, organic but deterministic. */
export function hill(
  seed: string,
  { cx = 50, cy = 50, r = 46, rings = 8, wobble = 0.22, drift = 0.35, points = 40, squash = 1, decimals = 1 } = {},
): Hill {
  const rand = rng(seed);
  const harmonics = [1, 2, 3, 5].map((j) => ({ j, amp: (rand() * wobble) / Math.sqrt(j), phase: rand() * Math.PI * 2 }));
  const angle = rand() * Math.PI * 2;
  const dx = Math.cos(angle) * r * drift;
  const dy = Math.sin(angle) * r * drift;
  const out: string[] = [];
  for (let k = 0; k < rings; k++) {
    const s = 1 - (k / rings) * 0.9;
    const ccx = cx + dx * (1 - s);
    const ccy = cy + dy * (1 - s);
    const pts: Pt[] = [];
    for (let i = 0; i < points; i++) {
      const th = (i / points) * Math.PI * 2;
      let m = 1;
      for (const h of harmonics) m += h.amp * Math.sin(h.j * th + h.phase + k * 0.05 * h.j);
      const rr = r * s * m;
      pts.push([ccx + Math.cos(th) * rr, ccy + Math.sin(th) * rr * squash]);
    }
    out.push(closedPath(pts, decimals));
  }
  return { rings: out, summit: [r1(cx + dx * 0.95), r1(cy + dy * 0.95)] };
}

/** Smooth open path through points (Catmull-Rom → cubic Bézier). */
export function smoothPath(pts: Pt[]) {
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  return d;
}

/** Size and margins of the large course profile (course page and pace planner). */
export const WIDE = { width: 1200, height: 300, padX: 24, top: 0.2, bottom: 0.82 };
