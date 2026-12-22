import { site } from '../site.config';

/** Resolves a root-relative path against site.url. */
export function absolute(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const base = site.url.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

/** Formats a numeric price in site.payments.currency without trailing .00. */
export function money(amount: number): string {
  return new Intl.NumberFormat(site.locale, {
    style: 'currency',
    currency: site.payments.currency,
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

/** Formats a Date into an archival broadsheet date stamp (e.g. 18 Dec 2026). */
export function shortDate(date: Date): string {
  return new Intl.DateTimeFormat(site.locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/** Estimates reading minutes from raw Markdown text. */
export function readingMinutes(body = ''): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 210));
}
