/** Shared helpers across pages and components. */
import { site } from '../site.config';

/** True when a link leaves this site. */
export const isExternal = (href: string) => /^https?:\/\//i.test(href) && !href.startsWith(site.url);

/**
 * Attributes for any anchor: external links open in a new tab with rel="noopener";
 * affiliate or sponsored show-note picks get rel="sponsored noopener".
 */
export function linkAttrs(href: string, sponsored = false) {
  if (!isExternal(href)) return {};
  return {
    target: '_blank',
    rel: sponsored ? 'sponsored noopener' : 'noopener',
  };
}

/** Absolute URL on this site, used for canonical tags, feeds and JSON-LD. */
export const absolute = (path: string) => new URL(path, site.url + '/').href;

/** Membership plan checkout link, falling back to /contact/ with topic preselected. */
export function planCheckoutLink(planId: string, cycle: 'monthly' | 'annual') {
  const link = site.payments.links[planId]?.[cycle];
  if (link && link.trim()) return link.trim();
  if (planId === 'listener') return '/episodes/rss.xml';
  return `/contact/?topic=membership&plan=${encodeURIComponent(planId)}&cycle=${cycle}`;
}

/** Sponsor slot reservation link, falling back to /contact/?topic=sponsor. */
export function sponsorSlotLink(slotId: string) {
  const link = site.payments.sponsorLinks[slotId];
  if (link && link.trim()) return link.trim();
  return `/contact/?topic=sponsor&slot=${encodeURIComponent(slotId)}`;
}

/** Format EP. 048 from episode number 48. */
export const epCode = (num: number) => `EP. ${String(num).padStart(3, '0')}`;

/** Parse "mm:ss" or "hh:mm:ss" into total seconds. */
export function parseTimecode(tc: string): number {
  const parts = tc.trim().split(':').map((n) => Number(n) || 0);
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0] || 0;
}

/** Format total seconds into "mm:ss" (or "h:mm:ss" if >= 3600). */
export function formatSeconds(sec: number): string {
  const total = Math.max(0, Math.floor(sec));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/** Deterministic 48-bar waveform amplitude profile (values 18..96) seeded by episode id. */
export function buildWaveformBars(seedText: string, count = 48): number[] {
  let h = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    h ^= seedText.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const bars: number[] = [];
  for (let i = 0; i < count; i++) {
    h ^= i + 37;
    h = Math.imul(h, 16777619);
    const n1 = ((h >>> 0) % 1000) / 1000;
    const envelope = Math.sin((Math.PI * (i + 2)) / (count + 3));
    const phrase = 0.55 + 0.45 * Math.sin(i * 0.65 + (h % 7));
    const raw = 20 + (0.35 + 0.65 * envelope) * (0.45 * n1 + 0.55 * phrase) * 76;
    bars.push(Math.round(Math.max(18, Math.min(96, raw))));
  }
  return bars;
}

/** Format Date as "12 Nov 2026". */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Format Date as "2026-11-12". */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Initials for studio monogram badges. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
