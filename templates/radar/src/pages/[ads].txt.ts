/**
 * /ads.txt — only generated when ads.adsenseClient is filled in site.config.ts.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { site } from '../site.config';

export const getStaticPaths: GetStaticPaths = () => {
  const client: string = site.ads.adsenseClient;
  return client.trim() ? [{ params: { ads: 'ads' } }] : [];
};

export const GET: APIRoute = () => {
  const publisher = site.ads.adsenseClient.replace(/^ca-/, '');
  return new Response(`google.com, ${publisher}, DIRECT, f08c47fec0942fa0\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
