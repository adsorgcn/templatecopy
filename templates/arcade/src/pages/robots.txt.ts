import type { APIRoute } from 'astro';
import { site, isPlaceholderUrl } from '../site.config';

export const GET: APIRoute = () => {
  const origin = site.url.replace(/\/$/, '');
  const body = isPlaceholderUrl(site.url)
    ? `# Placeholder domain (${site.url}) active — indexing blocked until live domain is configured in src/site.config.ts\nUser-agent: *\nDisallow: /\n`
    : `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap-index.xml\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
