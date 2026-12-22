import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';
import { site } from './src/site.config';
import { siteTokens, outboundLinks } from './src/lib/markdown-plugins';

export default defineConfig({
  site: site.url,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
  markdown: {
    processor: satteri({
      mdastPlugins: [siteTokens],
      hastPlugins: [outboundLinks],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
