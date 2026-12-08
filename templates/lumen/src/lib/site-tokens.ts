/**
 * Lets Markdown content use values from site.config.ts.
 * Write {{site.name}}, {{site.email}}, {{site.support}}, {{site.security}},
 * {{site.url}}, {{company.legalName}} or {{company.address}} anywhere in a
 * .md file and the real value is filled in at build time.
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
    if (has(node.url)) ctx.setField(node, 'url', fill(node.url));
  },
};
