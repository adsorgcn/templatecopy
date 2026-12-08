/**
 * Geometry of the scope: where every tool sits.
 *
 *   bearing (angle)  = category sector, 45° each, clockwise from north
 *   range (distance) = price band, free at the centre, paid at the rim
 *
 * Positions are calculated from the content alone, so they never change
 * between builds unless the tools themselves change.
 */
import { PRICE_BANDS, type PriceBand } from './taxonomy';

/** Radius of the scope disc in SVG units. The SVG viewBox is centred on 0,0. */
export const R = 400;
/** Outer edges of the four price bands, as a share of R. */
export const BAND_EDGES = [0.1, 0.325, 0.55, 0.775, 1] as const;

export interface Placement {
  bearing: number; // degrees, 0–360, clockwise from north
  ring: number; // 1–4
  dist: number; // 0–1 share of R
}

/** Small stable hash so jitter is the same on every build. */
export function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export const ringOf = (band: PriceBand) => PRICE_BANDS.indexOf(band) + 1;

/** x/y for a bearing (clockwise from north) and a distance from the centre. */
export function polar(bearing: number, dist: number): [number, number] {
  const a = (bearing * Math.PI) / 180;
  return [+(Math.sin(a) * dist).toFixed(2), +(-Math.cos(a) * dist).toFixed(2)];
}

/** SVG path of a ring segment (a slice of a doughnut) between two bearings. */
export function wedgePath(from: number, to: number, inner: number, outer: number): string {
  const [x1, y1] = polar(from, outer);
  const [x2, y2] = polar(to, outer);
  const [x3, y3] = polar(to, inner);
  const [x4, y4] = polar(from, inner);
  const large = to - from > 180 ? 1 : 0;
  if (inner <= 0) return `M0 0L${x1} ${y1}A${outer} ${outer} 0 ${large} 1 ${x2} ${y2}Z`;
  return `M${x1} ${y1}A${outer} ${outer} 0 ${large} 1 ${x2} ${y2}L${x3} ${y3}A${inner} ${inner} 0 ${large} 0 ${x4} ${y4}Z`;
}

/** A full ring (doughnut) between two radii; use with fill-rule="evenodd". */
export function annulusPath(inner: number, outer: number): string {
  const circle = (r: number) => `M0 ${-r}A${r} ${r} 0 1 1 0 ${r}A${r} ${r} 0 1 1 0 ${-r}Z`;
  return circle(outer) + circle(inner);
}

/**
 * Spread tools that share a sector and a band evenly across the sector,
 * then add a little stable jitter so the scope does not look like a grid.
 */
export function placeAll(
  items: { id: string; sector: number; band: PriceBand }[],
): Map<string, Placement> {
  const cells = new Map<string, typeof items>();
  for (const item of items) {
    const key = `${item.sector}:${item.band}`;
    cells.set(key, [...(cells.get(key) ?? []), item]);
  }
  const out = new Map<string, Placement>();
  for (const group of cells.values()) {
    group.sort((a, b) => a.id.localeCompare(b.id));
    group.forEach((item, k) => {
      const h = hash(item.id);
      const ring = ringOf(item.band);
      // split the usable part of the sector (6°–39°) into one slot per tool,
      // then place each tool somewhere in the middle 70% of its slot
      const start = item.sector * 45 + 6;
      const slot = 33 / group.length;
      const bearing = start + slot * k + slot * (0.15 + ((h % 1000) / 1000) * 0.7);
      const inner = BAND_EDGES[ring - 1];
      const outer = BAND_EDGES[ring];
      const depth = 0.3 + (((h >>> 10) % 1000) / 1000) * 0.4;
      out.set(item.id, {
        bearing: Math.round(bearing * 10) / 10,
        ring,
        dist: inner + (outer - inner) * depth,
      });
    });
  }
  return out;
}

/** Sector range, e.g. 315 → "315°–360°" (the end is never wrapped to 000). */
export const brgRange = (start: number) =>
  `${String(start).padStart(3, '0')}°–${String(start + 45).padStart(3, '0')}°`;

/** "45" → "045°" */
export const brg = (deg: number) => `${String(Math.round(deg) % 360).padStart(3, '0')}°`;
