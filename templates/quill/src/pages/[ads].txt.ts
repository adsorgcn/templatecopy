// /ads.txt — only generated once `ads.adsenseClient` is set in src/site.config.ts.
import type { GetStaticPaths } from 'astro';
import { site } from '../site.config';

export const getStaticPaths = (() => {
  return site.ads.adsenseClient ? [{ params: { ads: 'ads' } }] : [];
}) satisfies GetStaticPaths;

export function GET() {
  const publisher = site.ads.adsenseClient.replace(/^ca-/, '');
  return new Response(`google.com, ${publisher}, DIRECT, f08c47fec0942fa0\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
