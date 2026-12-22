import type { APIRoute } from 'astro';
import { site, isPlaceholderDomain } from '../site.config';

// Block search crawlers while site.url still uses the https://example.com placeholder.
export const GET: APIRoute = () => {
  const body = isPlaceholderDomain
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap-index.xml\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
