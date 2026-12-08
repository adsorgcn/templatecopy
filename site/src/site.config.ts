/**
 * Everything about this site itself: name, address, menus.
 *
 * This is the GitHub Pages companion of templatecopy.com: the quick start for
 * developers and AI agents. It lives at https://adsorgcn.github.io/templatecopy/,
 * so every internal link goes through href() in src/lib/url.ts, which adds the
 * /templatecopy base. astro.config.ts takes `site` and `base` from `url` below.
 *
 * Package name and commands live in src/data/cli.ts.
 */

export const site = {
  name: 'Template Copy',
  /** Shown after the brand, so readers know which copy they are on. */
  edition: 'Developer copy',
  tagline: 'Quick start for developers and AI agents.',
  description:
    'Quick start for Template Copy, the open library of Astro site templates for AI agents: plugin and skill installs for each agent, the CLI, what is inside a template and how to add one.',
  /** Live address, no trailing slash. Origin + base path; see astro.config.ts. */
  url: 'https://adsorgcn.github.io/templatecopy',
  lang: 'en',
  company: 'Eastsoft Inc.',
  year: 2026,
  nav: [
    { label: 'Quick start', href: '/' },
    { label: 'CLI', href: '/cli/' },
    { label: 'Anatomy', href: '/anatomy/' },
    { label: 'Add a template', href: '/add-a-template/' },
  ],
} as const;

/** True while the address is still a placeholder: pages get noindex, robots.txt blocks all. */
export const isPlaceholderDomain = /(^|\.)example\.com$/i.test(new URL(site.url).hostname);
