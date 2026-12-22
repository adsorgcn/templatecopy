// Astro static site configuration. Site URL and tokens come from src/site.config.ts.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';
import { site } from './src/site.config';
import { siteTokens, outboundLinks } from './src/lib/site-tokens';

export default defineConfig({
  site: site.url,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    processor: satteri({ mdastPlugins: [siteTokens], hastPlugins: [outboundLinks] }),
    shikiConfig: { theme: 'vitesse-light', wrap: true },
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/(signin|signup)\/$/.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
