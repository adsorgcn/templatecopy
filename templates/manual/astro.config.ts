import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';
import { site } from './src/site.config';
import { hastPlugins } from './src/lib/markdown';

// Fonts ship from local @fontsource packages; nothing is fetched from a third party.
const fontFile = (pkg: string, file: string) => `./node_modules/${pkg}/files/${file}`;

export default defineConfig({
  site: site.url,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404/') })],
  vite: { plugins: [tailwindcss()] },
  markdown: {
    processor: satteri({ hastPlugins: hastPlugins as never }),
    shikiConfig: { theme: 'css-variables', wrap: false },
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Sans',
      cssVariable: '--font-text',
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      options: {
        variants: [
          { src: [fontFile('@fontsource-variable/ibm-plex-sans', 'ibm-plex-sans-latin-wdth-normal.woff2')], weight: '100 700', style: 'normal', stretch: '75% 100%' },
          { src: [fontFile('@fontsource-variable/ibm-plex-sans', 'ibm-plex-sans-latin-wdth-italic.woff2')], weight: '100 700', style: 'italic', stretch: '75% 100%' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Mono',
      cssVariable: '--font-code',
      fallbacks: ['ui-monospace', 'monospace'],
      options: {
        variants: [
          { src: [fontFile('@fontsource/ibm-plex-mono', 'ibm-plex-mono-latin-400-normal.woff2')], weight: '400', style: 'normal' },
          { src: [fontFile('@fontsource/ibm-plex-mono', 'ibm-plex-mono-latin-500-normal.woff2')], weight: '500', style: 'normal' },
          { src: [fontFile('@fontsource/ibm-plex-mono', 'ibm-plex-mono-latin-600-normal.woff2')], weight: '600', style: 'normal' },
        ],
      },
    },
  ],
});
