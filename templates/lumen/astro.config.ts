// Astro build settings. You rarely need to touch this file:
// the site address and name come from src/site.config.ts.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { site } from './src/site.config';
import { satteri } from '@astrojs/markdown-satteri';
import { siteTokens } from './src/lib/site-tokens';

export default defineConfig({
  site: site.url,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    processor: satteri({ mdastPlugins: [siteTokens] }),
    shikiConfig: { theme: 'vitesse-dark', wrap: true },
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
