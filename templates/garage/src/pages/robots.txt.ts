import type { APIRoute } from 'astro';
import { site, isPlaceholderDomain } from '../site.config';

// Blocks crawlers while site.url is still https://example.com; opens up automatically on live domain.
export const GET: APIRoute = () => {
  const body = isPlaceholderDomain
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap-index.xml\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
