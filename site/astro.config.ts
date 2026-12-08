// Astro build settings. The address comes from src/site.config.ts:
//   url 'https://adsorgcn.github.io/templatecopy'
//   -> site 'https://adsorgcn.github.io', base '/templatecopy'
// GitHub Pages serves a project site under /<repository>/, so every link,
// asset, the sitemap and canonical URLs carry that base.
import { defineConfig } from 'astro/config';
import type { AstroIntegration } from 'astro';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readdirSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site as siteConfig } from './src/site.config';

const { origin, pathname } = new URL(siteConfig.url);
const base = pathname.replace(/\/+$/, '') || '/';

/**
 * public/shots holds every screenshot size scripts/shoot.mjs ever wrote.
 * After the build, drop the ones no page, stylesheet or text file points to,
 * so GitHub Pages only gets what is shown.
 */
const pruneShots = (): AstroIntegration => ({
  name: 'prune-unused-shots',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const out = fileURLToPath(dir);
      const shots = join(out, 'shots');
      if (!existsSync(shots)) return;
      const texts: string[] = [];
      const walk = (d: string) => {
        for (const name of readdirSync(d, { withFileTypes: true })) {
          const p = join(d, name.name);
          if (name.isDirectory()) walk(p);
          else if (['.html', '.css', '.txt', '.xml', '.js'].includes(extname(name.name))) texts.push(readFileSync(p, 'utf8'));
        }
      };
      walk(out);
      const all = texts.join('\n');
      let removed = 0;
      for (const file of readdirSync(shots)) {
        if (!all.includes(`/shots/${file}`)) {
          rmSync(join(shots, file));
          removed += 1;
        }
      }
      logger.info(`removed ${removed} unused screenshot files from dist/shots`);
    },
  },
});

export default defineConfig({
  site: origin,
  base,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // keep the error page out of the sitemap
      filter: (page) => !/\/404\/?$/.test(page),
    }),
    pruneShots(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
