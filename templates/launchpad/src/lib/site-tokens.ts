/**
 * Markdown pipeline plugins for @astrojs/markdown-satteri:
 * 1. Replaces {{site.name}}, {{site.email}}, {{site.url}}, {{site.support}},
 *    {{site.security}}, {{company.legalName}}, {{company.address}} at build time.
 * 2. Adds target="_blank" rel="noopener" (plus sponsored on affiliateHosts) to external links.
 * 3. Wraps Markdown tables in a keyboard-focusable horizontal scroll region for 320px screens.
 */
import type { MdastPluginDefinition } from 'satteri';
import { site } from '../site.config';
import { isAffiliateHost } from './util';

const values: Record<string, string> = {
  'site.name': site.name,
  'site.binary': site.binary,
  'site.email': site.email,
  'site.url': site.url,
  'site.support': site.emails.support || site.email,
  'site.sales': site.emails.sales || site.email,
  'site.security': site.emails.security || site.email,
  'company.legalName': site.company.legalName,
  'company.address': site.company.address,
};

const pattern = /\{\{\s*([a-zA-Z.]+)\s*\}\}|%7B%7B([a-zA-Z.]+)%7D%7D/g;
const fill = (text: string) =>
  text.replace(pattern, (whole, k1?: string, k2?: string) => values[k1 ?? k2 ?? ''] ?? whole);
const has = (text: string | undefined) =>
  typeof text === 'string' && (text.includes('{{') || text.includes('%7B%7B'));

export const siteTokens: MdastPluginDefinition = {
  name: 'launchpad-site-tokens',
  text(node, ctx) {
    if (has(node.value)) ctx.setField(node, 'value', fill(node.value));
  },
  inlineCode(node, ctx) {
    if (has(node.value)) ctx.setField(node, 'value', fill(node.value));
  },
  link(node, ctx) {
    if (has(node.url)) ctx.setField(node, 'url', fill(node.url));
  },
};

type HastNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

type HastCtx = {
  setProperty(node: HastNode, key: string, value: unknown): void;
};

const el = (tagName: string, properties: Record<string, unknown>, children: HastNode[] = []): HastNode => ({
  type: 'element',
  tagName,
  properties,
  children,
});

const externalLinks = {
  name: 'launchpad-external-links',
  element: {
    filter: ['a'],
    visit(node: HastNode, ctx: HastCtx) {
      const raw = String(node.properties?.href ?? '');
      const href = has(raw) ? fill(raw) : raw;
      if (href !== raw) ctx.setProperty(node, 'href', href);
      if (/^https?:\/\//i.test(href) && !href.startsWith(site.url)) {
        ctx.setProperty(node, 'target', '_blank');
        ctx.setProperty(
          node,
          'rel',
          isAffiliateHost(href) ? 'sponsored nofollow noopener' : 'noopener',
        );
      }
    },
  },
};

const responsiveTables = {
  name: 'launchpad-responsive-tables',
  element: {
    filter: ['table'],
    visit(node: HastNode) {
      return el(
        'div',
        {
          className: ['table-scroll'],
          tabIndex: 0,
          role: 'region',
          ariaLabel: 'Data table',
        },
        [node],
      );
    },
  },
};

export const hastPlugins = [externalLinks, responsiveTables];
