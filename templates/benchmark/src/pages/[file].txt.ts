import type { APIRoute } from 'astro';
import { site } from '../site.config';

// /ads.txt is generated only when `site.ads.adsenseClient` is configured in src/site.config.ts.
export function getStaticPaths() {
  return site.ads.adsenseClient.trim() ? [{ params: { file: 'ads' } }] : [];
}

export const GET: APIRoute = () => {
  const pub = site.ads.adsenseClient.trim().replace(/^ca-/, '');
  return new Response(`google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
