import type { APIRoute } from 'astro';
import { site, isPlaceholderDomain } from '../site.config';

// While the site still uses example.com, keep every crawler out.
export const GET: APIRoute = () => {
  const body = isPlaceholderDomain
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\nDisallow: /signin/\n\nSitemap: ${site.url}/sitemap-index.xml\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
