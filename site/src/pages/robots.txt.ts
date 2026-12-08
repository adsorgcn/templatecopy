/**
 * robots.txt: open to every crawler, with the sitemap.
 * Blocks everything if site.url is ever set back to a placeholder.
 *
 * On GitHub Pages this file is served at /templatecopy/robots.txt. Crawlers only
 * read robots.txt at the root of a host, so it is here for tools and people that
 * look for it next to the site; the sitemap is also linked from llms.txt.
 */
import type { APIRoute } from 'astro';
import { isPlaceholderDomain } from '../site.config';
import { abs } from '../lib/url';

export const GET: APIRoute = () => {
  const body = isPlaceholderDomain
    ? ['# Placeholder address: indexing is off until site.url is changed in src/site.config.ts', 'User-agent: *', 'Disallow: /', '']
    : ['User-agent: *', 'Allow: /', '', `Sitemap: ${abs('/sitemap-index.xml')}`, ''];
  return new Response(body.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
