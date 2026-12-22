/**
 * Markdown plugins for @astrojs/markdown-satteri:
 *
 * 1) siteTokens: lets .md files (privacy, terms, refund, journal) reference
 *    {{site.name}}, {{site.email}}, {{site.eventsEmail}}, {{site.bakeryEmail}},
 *    {{site.phone}}, {{site.url}}, {{company.legalName}}, {{company.address}},
 *    {{policy.corkage}}, {{policy.cancelHours}}, {{policy.privateCancelDays}}.
 * 2) outboundLinks: gives every external Markdown link target="_blank" and
 *    rel="noopener", plus rel="sponsored nofollow" for site.affiliateHosts.
 */
import type { MdastPluginDefinition } from 'satteri';
import { site } from '../site.config';

const values: Record<string, string> = {
  'site.name': site.name,
  'site.email': site.email,
  'site.eventsEmail': site.emails.events || site.email,
  'site.bakeryEmail': site.emails.bakery || site.email,
  'site.phone': site.phone,
  'site.url': site.url,
  'company.legalName': site.company.legalName,
  'company.address': site.company.address,
  'policy.corkage': site.policy.corkage,
  'policy.cancelHours': String(site.policy.cancelHours),
  'policy.privateCancelDays': String(site.policy.privateCancelDays),
};

const pattern = /\{\{\s*([a-zA-Z.]+)\s*\}\}/g;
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

type ElementNode = { properties?: Record<string, unknown> };
type HastCtx = { setProperty: (node: never, key: string, value: unknown) => void };

export const outboundLinks = {
  name: 'outbound-links',
  element: {
    filter: ['a'],
    visit(node: ElementNode, ctx: HastCtx) {
      const href = node.properties?.href;
      if (typeof href !== 'string' || !/^https?:\/\//i.test(href)) return;
      const host = new URL(href).host;
      if (host === new URL(site.url).host) return;
      const paid = site.affiliateHosts.some((h) => host === h || host.endsWith('.' + h));
      ctx.setProperty(node as never, 'target', '_blank');
      ctx.setProperty(node as never, 'rel', paid ? ['sponsored', 'nofollow', 'noopener'] : ['noopener']);
    },
  },
};
