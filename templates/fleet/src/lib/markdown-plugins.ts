/**
 * Build-time Markdown plugins wired into @astrojs/markdown-satteri in astro.config.ts:
 *
 * 1. siteTokens: Replaces {{site.name}}, {{site.email}}, {{site.url}}, {{site.reservations}},
 *    {{site.concierge}}, {{site.legal}}, {{company.legalName}} and {{company.address}}
 *    inside Markdown prose, inline code and links.
 * 2. outboundLinks: Ensures every external http(s) link opens in a new tab with rel="noopener"
 *    (plus rel="sponsored nofollow" when matching site.affiliateHosts).
 */
import { site } from '../site.config';

const values: Record<string, string> = {
  'site.name': site.name,
  'site.email': site.email,
  'site.url': site.url,
  'site.reservations': site.emails.reservations || site.email,
  'site.concierge': site.emails.concierge || site.email,
  'site.legal': site.emails.legal || site.email,
  'company.legalName': site.company.legalName,
  'company.address': site.company.address,
};

const pattern = /\{\{\s*([a-zA-Z0-9_.]+)\s*\}\}/g;
const fill = (text: string) => text.replace(pattern, (whole, key: string) => values[key] ?? whole);
const has = (text: string | undefined) => typeof text === 'string' && text.includes('{{');

type Ctx = {
  setField: (node: never, key: string, value: unknown) => void;
  setProperty: (node: never, key: string, value: unknown) => void;
};
type TextNode = { value: string };
type LinkNode = { url: string };
type ElementNode = { properties?: Record<string, unknown> };

export const siteTokens = {
  name: 'site-tokens',
  text(node: TextNode, ctx: Ctx) {
    if (has(node.value)) ctx.setField(node as never, 'value', fill(node.value));
  },
  inlineCode(node: TextNode, ctx: Ctx) {
    if (has(node.value)) ctx.setField(node as never, 'value', fill(node.value));
  },
  link(node: LinkNode, ctx: Ctx) {
    let raw = node.url;
    try {
      raw = decodeURI(raw);
    } catch {
      /* keep raw */
    }
    if (has(raw)) ctx.setField(node as never, 'url', fill(raw));
  },
};

export const outboundLinks = {
  name: 'outbound-links',
  element: {
    filter: ['a'],
    visit(node: ElementNode, ctx: Ctx) {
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
