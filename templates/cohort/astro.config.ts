// Astro settings. The site address comes from src/site.config.ts, so you never edit it here.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import tailwindcss from '@tailwindcss/vite';
import { site } from './src/site.config';
import { siteTokens } from './src/lib/site-tokens';

export default defineConfig({
  site: site.url,
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  markdown: {
    // fills %SITE_NAME%, %SITE_EMAIL% … in Markdown with values from site.config.ts
    processor: satteri({ mdastPlugins: [siteTokens] }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
