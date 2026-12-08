// Astro settings. You rarely need to touch this file:
// the site address, name and everything else you edit lives in src/site.config.ts.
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
  integrations: [
    // cart and checkout are personal pages, they stay out of search results
    sitemap({ filter: (page) => !/\/(cart|checkout)\/$/.test(page) }),
  ],
  markdown: {
    // {{tokens}} from site.config.ts in Markdown, and new-tab outbound links
    processor: satteri({ mdastPlugins: [siteTokens], hastPlugins: [outboundLinks] }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
