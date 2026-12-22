/**
 * Markdown AST & HAST plugins wired into `satteri` in `astro.config.ts`:
 * 1. `siteTokens`: replaces `{{site.name}}`, `{{site.email}}`, `{{site.url}}`,
 *    `{{site.support}}`, `{{site.security}}`, `{{company.legalName}}`, and
 *    `{{company.address}}` inside Markdown prose, inline code and link URLs.
 * 2. `outboundLinks`: ensures every external link rendered from Markdown opens
 *    in a new tab with `rel="noopener"` (and `sponsored nofollow` for affiliate hosts).
 */
import type { MdastPluginDefinition } from 'satteri';
import { site } from '../site.config';

const values: Record<string, string> = {
  'site.name': site.name,
  'site.email': site.email,
  'site.url': site.url,
  'site.support': site.emails.support || site.email,
  'site.security': site.emails.security || site.email,
  'company.legalName': site.company.legalName,
  'company.address': site.company.address,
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

type HastCtx = {
  setProperty: (node: never, key: string, value: unknown) => void;
};
type ElementNode = { properties?: Record<string, unknown> };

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
