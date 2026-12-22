/**
 * Markdown plugins for satteri, wired up in astro.config.ts:
 * 1) siteTokens: replaces {{site.name}}, {{site.email}}, {{site.url}},
 *    {{company.legalName}}, {{company.address}}, {{event.datesLabel}},
 *    {{event.venueName}}, {{event.refundCutoffDays}}, {{event.transferCutoffDays}}
 *    inside any .md file at build time.
 * 2) outboundLinks: external links open in a new tab with rel="noopener".
 */
import type { MdastPluginDefinition, HastPluginDefinition } from 'satteri';
import { site } from '../site.config';

const values: Record<string, string> = {
  'site.name': site.name,
  'site.email': site.email,
  'site.url': site.url,
  'site.tickets': site.emails.tickets || site.email,
  'site.sponsors': site.emails.sponsors || site.email,
  'site.speakers': site.emails.speakers || site.email,
  'company.legalName': site.company.legalName,
  'company.address': site.company.address,
  'event.datesLabel': site.event.datesLabel,
  'event.venueName': site.event.venueName,
  'event.venueAddress': site.event.venueAddress,
  'event.refundCutoffDays': String(site.event.refundCutoffDays),
  'event.transferCutoffDays': String(site.event.transferCutoffDays),
};

const pattern = /\{\{\s*([a-zA-Z0-9_.]+)\s*\}\}/g;
const fill = (text: string) => text.replace(pattern, (whole, key: string) => values[key] ?? whole);
const has = (text: string | undefined) => typeof text === 'string' && text.includes('{{');

export const siteTokens: MdastPluginDefinition = {
  name: 'site-tokens',
  text(node, ctx) {
    if (has(node.value)) ctx.setField(node, 'value', fill(node.value));
  },
  inlineCode(node, ctx) {
    if (has(node.value)) ctx.setField(node, 'value', fill(node.value));
  },
  link(node, ctx) {
    let raw = node.url;
    try {
      raw = decodeURI(raw);
    } catch {
      /* keep raw */
    }
    if (has(raw)) ctx.setField(node, 'url', fill(raw));
  },
};

export const outboundLinks: HastPluginDefinition = {
  name: 'outbound-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      const href = node.properties?.href;
      if (typeof href !== 'string' || !/^https?:\/\//i.test(href)) return;
      const host = new URL(href).host;
      if (host === new URL(site.url).host) return;
      const paid = site.affiliateHosts.some((h) => host === h || host.endsWith('.' + h));
      ctx.setProperty(node, 'target', '_blank');
      ctx.setProperty(node, 'rel', paid ? ['sponsored', 'nofollow', 'noopener'] : ['noopener']);
    },
  },
};
