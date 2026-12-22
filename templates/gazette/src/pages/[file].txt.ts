import type { APIRoute } from 'astro';
import { site } from '../site.config';

export function getStaticPaths() {
  const paths: { params: { file: string }; props: { body: string } }[] = [];

  const client = site.ads.adsenseClient.trim();
  if (client) {
    const pubId = client.replace(/^ca-/, '');
    paths.push({
      params: { file: 'ads' },
      props: {
        body: `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`,
      },
    });
  }

  return paths;
}

export const GET: APIRoute = ({ props }) => {
  return new Response(String(props.body || ''), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
