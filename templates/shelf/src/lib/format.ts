// Small formatting helpers shared by pages, components and markdown plugins.
import { site } from '../site.config';

const moneyFmt = (digits: number) =>
  new Intl.NumberFormat(site.locale, {
    style: 'currency',
    currency: site.currency,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });

/** 38 → "$38", 12.5 → "$12.50" */
export function money(n: number): string {
  return moneyFmt(Number.isInteger(n) ? 0 : 2).format(n);
}

export function longDate(d: Date): string {
  return d.toLocaleDateString(site.locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export function shortDate(d: Date): string {
  return d.toLocaleDateString(site.locale, { month: 'short', day: 'numeric', timeZone: 'UTC' });
}

export function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/** Minutes to read, from the raw markdown body. */
export function minutesToRead(body = ''): number {
  const words = body.replace(/[#>*_`\-\[\]()]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export const inches = (mm: number) => `${(mm / 25.4).toFixed(1)} in`;
export const ounces = (ml: number) => `${Math.round(ml / 29.574)} fl oz`;
export const pounds = (g: number) => `${(g / 453.6).toFixed(1)} lb`;

/** Absolute URL on this site. */
export function absolute(path: string): string {
  return new URL(path, site.url).href;
}

export function plural(n: number, one: string, many = one + 's'): string {
  return `${n} ${n === 1 ? one : many}`;
}
