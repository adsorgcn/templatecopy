// Build settings. You normally never touch this file: the site address comes
// from src/site.config.ts, fonts are listed once below.
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';
import { site } from './src/site.config';
import { inkFootnotes, sectionMarks, outboundLinks, adBreaks } from './src/lib/margins.mjs';

const fontFile = (pkg: string, file: string) => `@fontsource-variable/${pkg}/files/${file}`;

export default defineConfig({
  site: site.url,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/commonplace/'),
    }),
  ],
  markdown: {
    processor: satteri({
      hastPlugins: [sectionMarks, outboundLinks(site.url), inkFootnotes, adBreaks],
      features: { gfm: true, smartPunctuation: true },
    }),
  },
  fonts: [
    // Newsreader sets both headlines and text: its optical-size axis (6–72) turns it
    // into a sharp display cut at large sizes and a sturdy reading cut at body size.
    {
      provider: fontProviders.local(),
      name: 'Newsreader',
      cssVariable: '--font-newsreader',
      fallbacks: ['Georgia', 'serif'],
      display: 'swap',
      options: {
        variants: [
          { src: [fontFile('newsreader', 'newsreader-latin-opsz-normal.woff2')], weight: '200 800', style: 'normal' },
          { src: [fontFile('newsreader', 'newsreader-latin-opsz-italic.woff2')], weight: '200 800', style: 'italic' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Schibsted Grotesk',
      cssVariable: '--font-schibsted',
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      display: 'swap',
      options: {
        variants: [
          { src: [fontFile('schibsted-grotesk', 'schibsted-grotesk-latin-wght-normal.woff2')], weight: '400 900', style: 'normal' },
        ],
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
    // Ship scripts as small cached files instead of inlining them into every page.
    build: { assetsInlineLimit: 0 },
  },
});
