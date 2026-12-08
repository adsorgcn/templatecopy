/**
 * robots.txt — blocks everything while the site still uses the
 * placeholder address in site.config.ts, opens up once a real domain is set.
 */
import type { APIRoute } from 'astro';
import { site, isPlaceholderDomain } from '../site.config';

export const GET: APIRoute = () => {
  const body = isPlaceholderDomain
    ? ['# Placeholder address: indexing is off until site.url is changed in src/site.config.ts', 'User-agent: *', 'Disallow: /', '']
    : ['User-agent: *', 'Allow: /', '', `Sitemap: ${new URL('/sitemap-index.xml', site.url).href}`, ''];
  return new Response(body.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
