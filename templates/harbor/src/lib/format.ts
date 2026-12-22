import { site, type SeasonId } from '../site.config';

export function absolute(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${site.url.replace(/\/$/, '')}${clean}`;
}

export function money(amount: number): string {
  return new Intl.NumberFormat(site.locale, {
    style: 'currency',
    currency: site.payments.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat(site.locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function seasonMeta(id: SeasonId) {
  return site.seasons.find((s) => s.id === id) ?? site.seasons[0];
}

export function portalTotal(directTotal: number): number {
  return Math.round(directTotal * (1 + site.stay.portalMarkupPct / 100));
}

export function directSavings(directTotal: number): number {
  return portalTotal(directTotal) - directTotal;
}
