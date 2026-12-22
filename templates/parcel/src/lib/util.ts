/** Shared formatting, link safety and spatial calculation helpers. */
import { site } from '../site.config';

/** True when an href points outside this site's origin. */
export const isExternal = (href: string) => /^https?:\/\//i.test(href) && !href.startsWith(site.url);

/** Attributes for links: external links get target="_blank" rel="noopener"; affiliate links add sponsored nofollow. */
export function linkAttrs(href: string, sponsored = false) {
  if (!isExternal(href)) return {};
  return {
    target: '_blank',
    rel: sponsored ? 'sponsored nofollow noopener' : 'noopener',
  };
}

/** Absolute URL for canonical tags and JSON-LD structured data. */
export const absolute = (path: string) => new URL(path, site.url + '/').href;

/** Format currency values cleanly ($1,180,000 or $4,200). */
export function formatMoney(amount: number) {
  return new Intl.NumberFormat(site.locale, {
    style: 'currency',
    currency: site.payments.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Compute price per square metre rounded to nearest integer. */
export function pricePerSqm(price: number, areaSqm: number) {
  if (!areaSqm || areaSqm <= 0) return 0;
  return Math.round(price / areaSqm);
}

/** Format price with /mo suffix for rentals or total for sales. */
export function formatListingPrice(price: number, tenure: 'sale' | 'rent' | 'sold') {
  const base = formatMoney(price);
  return tenure === 'rent' ? `${base} / mo` : base;
}

/** Format $/m² readout for sales ($9,120 / m²) or rentals ($42 / m² / mo). */
export function formatSqmRate(price: number, areaSqm: number, tenure: 'sale' | 'rent' | 'sold') {
  const rate = pricePerSqm(price, areaSqm);
  if (tenure === 'rent') {
    const rounded = (price / Math.max(areaSqm, 1)).toFixed(0);
    return `${site.payments.symbol}${rounded} / m² · mo`;
  }
  return `${formatMoney(rate)} / m²`;
}

/** Compass cardinal & ordinal label from azimuth degrees (0 = N, 90 = E, 180 = S, 270 = W). */
export function compassLabel(deg: number) {
  const norm = ((deg % 360) + 360) % 360;
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const idx = Math.round(norm / 45) % 8;
  return `${String(Math.round(norm)).padStart(3, '0')}° ${dirs[idx]}`;
}

/** Short UTC date: 14 Nov 2026 */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** ISO YYYY-MM-DD */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Reading time in minutes for journal essays. */
export function readMinutes(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
}
