// Small formatting helpers: money, dates, durations. Locale and currency come from site.config.ts.
import { site } from '../site.config';

export function money(amount: number) {
  return new Intl.NumberFormat(site.locale, {
    style: 'currency',
    currency: site.currency,
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

export function longDate(d: Date) {
  return new Intl.DateTimeFormat(site.locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
}

export function shortDate(d: Date) {
  return new Intl.DateTimeFormat(site.locale, { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(d);
}

export function dayMonth(d: Date) {
  const day = new Intl.DateTimeFormat(site.locale, { day: '2-digit', timeZone: 'UTC' }).format(d);
  const month = new Intl.DateTimeFormat(site.locale, { month: 'short', timeZone: 'UTC' }).format(d);
  return { day, month };
}

export function isoDate(d: Date) {
  return d.toISOString().slice(0, 10);
}

/** 205 → "3 h 25 min" */
export function duration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${m} min` : `${h} h`;
}

export const pad2 = (n: number) => String(n).padStart(2, '0');

/** rough reading time for Markdown bodies */
export function readingMinutes(text = '') {
  const words = text.replace(/[#>*_`\-\[\]()]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
