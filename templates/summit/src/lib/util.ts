/** Small helpers shared across pages and components. */
import { site } from '../site.config';

/** True when a link leaves this site. */
export const isExternal = (href: string) => /^https?:\/\//i.test(href) && !href.startsWith(site.url);

/** External links open in a new tab with rel="noopener"; sponsored links add sponsored + nofollow. */
export function linkAttrs(href: string, sponsored = false) {
  if (!isExternal(href)) return {};
  return { target: '_blank', rel: sponsored ? 'sponsored nofollow noopener' : 'noopener' };
}

/** Absolute URL on this site, for canonical tags and JSON-LD. */
export const absolute = (path: string) => new URL(path, site.url + '/').href;

/** Checkout URL for a ticket pass, falling back to /contact/?pass=<id>. */
export function passCheckoutHref(passId: string) {
  const link = site.payments.links[passId];
  return link && link.trim() ? link.trim() : `/contact/?topic=tickets&pass=${encodeURIComponent(passId)}`;
}

/** Checkout or inquiry URL for a sponsorship tier, falling back to /contact/?topic=sponsor&tier=<id>. */
export function sponsorCheckoutHref(tierId: string) {
  const link = site.payments.sponsorLinks[tierId];
  return link && link.trim() ? link.trim() : `/contact/?topic=sponsor&tier=${encodeURIComponent(tierId)}`;
}

/** Format money using site currency (e.g. "$340"). */
export function formatMoney(amount: number) {
  return new Intl.NumberFormat(site.locale, {
    style: 'currency',
    currency: site.payments.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

/** 14 Oct 2027 */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** 2027-10-14 */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Reading time in minutes for a Markdown dispatch. */
export function readMinutes(body = '') {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Look up day metadata from site.event.days by id. */
export function getDayMeta(dayId: string) {
  return site.event.days.find((d) => d.id === dayId) ?? site.event.days[0];
}

/** Look up room metadata from site.event.rooms by id. */
export function getRoomMeta(roomId: string) {
  return site.event.rooms.find((r) => r.id === roomId) ?? site.event.rooms[0];
}

/** Convert HH:MM into minutes from midnight for sorting and duration calculation. */
export function toMinutes(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}
