// Astro build settings. Site address and metadata live in src/site.config.ts.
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
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
