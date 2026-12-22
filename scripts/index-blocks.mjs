#!/usr/bin/env node
// Build a structured JSON catalog of every template's Design DNA (@theme tokens,
// self-hosted Fontsource stacks, content collections, routes, I-Lang book ID) and
// modular Astro building blocks (src/components/*.astro) across the repository.
//
// Usage:
//   node scripts/index-blocks.mjs                     # full JSON catalog to stdout
//   node scripts/index-blocks.mjs --summary           # human-readable inventory table
//   node scripts/index-blocks.mjs --out blocks.json   # write JSON catalog to a file
//   node scripts/index-blocks.mjs --template nexus    # inspect one template's DNA + blocks
//   node scripts/index-blocks.mjs --group interactive # filter blocks by functional group
//
// MIT, Copyright (c) 2026 Eastsoft Inc.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const defaultRoot = fileURLToPath(new URL('..', import.meta.url));

function walkFiles(dir, extFilter = null) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      out.push(...walkFiles(full, extFilter));
    } else if (!extFilter || extFilter(full)) {
      out.push(full);
    }
  }
  return out.sort();
}

function parseSiteConfig(siteConfigPath) {
  if (!existsSync(siteConfigPath)) return { demoBrand: null, tagline: null };
  const src = readFileSync(siteConfigPath, 'utf8');
  const nameMatch = src.match(/\bname:\s*(['"`])((?:\\.|(?!\1).)*)\1/);
  const tagMatch = src.match(/\btagline:\s*(['"`])((?:\\.|(?!\1).)*)\1/);
  return {
    demoBrand: nameMatch ? nameMatch[2].replace(/\\(['"`])/g, '$1') : null,
    tagline: tagMatch ? tagMatch[2].replace(/\\(['"`])/g, '$1') : null,
  };
}

function parseGlobalCss(cssPath) {
  if (!existsSync(cssPath)) {
    return {
      colorScheme: 'unknown',
      fontPackages: [],
      tokens: { colors: {}, fonts: {}, typography: {}, easing: {} },
    };
  }
  const css = readFileSync(cssPath, 'utf8');

  const fontPackages = [
    ...new Set(
      [...css.matchAll(/@import\s+['"](@fontsource(?:-variable)?\/[^/'"]+)/g)].map((m) => m[1]),
    ),
  ];

  const schemes = [...new Set([...css.matchAll(/color-scheme:\s*([^;}\n]+);/g)].map((m) => m[1].trim()))];
  const hasThemeDataAttr = /\[data-(?:paper|theme|mode)=/.test(css);
  const colorScheme = hasThemeDataAttr
    ? 'multi-mode'
    : schemes.length === 1
      ? schemes[0]
      : schemes.join(' | ') || 'light';

  const colors = {};
  const fonts = {};
  const typography = {};
  const easing = {};

  const themeMatch = css.match(/@theme\s*\{([\s\S]*?)\n\}/);
  if (themeMatch) {
    for (const m of themeMatch[1].matchAll(/(--[a-zA-Z0-9_-]+)\s*:\s*([^;]+);/g)) {
      const key = m[1].trim();
      const val = m[2].replace(/\s+/g, ' ').trim();
      if (key.startsWith('--color-')) colors[key] = val;
      else if (key.startsWith('--font-')) fonts[key] = val;
      else if (key.startsWith('--text-')) typography[key] = val;
      else if (key.startsWith('--ease-')) easing[key] = val;
    }
  }

  return {
    colorScheme,
    fontPackages,
    tokens: { colors, fonts, typography, easing },
  };
}

function parseCollections(tplDir) {
  const cfgPath = join(tplDir, 'src', 'content.config.ts');
  if (!existsSync(cfgPath)) return [];
  const src = readFileSync(cfgPath, 'utf8');
  const exportBlock = src.match(/export\s+const\s+collections\s*=\s*\{([^}]*)\}/m);
  if (!exportBlock) return [];
  const names = exportBlock[1]
    .split(',')
    .map((part) => part.split(':')[0].trim())
    .filter((name) => /^[a-zA-Z0-9_]+$/.test(name));

  return names.map((name) => {
    const folder = join(tplDir, 'src', 'content', name);
    const jsonFile = join(tplDir, 'src', 'content', `${name}.json`);
    let entries = 0;
    if (existsSync(folder) && statSync(folder).isDirectory()) {
      entries = walkFiles(folder, (f) => /\.(md|mdx|json|yaml|yml)$/.test(f)).length;
    } else if (existsSync(jsonFile)) {
      try {
        const parsed = JSON.parse(readFileSync(jsonFile, 'utf8'));
        entries = Array.isArray(parsed) ? parsed.length : Object.keys(parsed).length;
      } catch {
        entries = 1;
      }
    }
    return { name, entries };
  });
}

function parseRoutes(tplDir) {
  const pagesDir = join(tplDir, 'src', 'pages');
  const files = walkFiles(pagesDir, (f) => /\.(astro|ts|js)$/.test(f));
  return files.map((file) => {
    const rel = relative(pagesDir, file).replace(/\\/g, '/');
    if (rel === 'index.astro') return '/';
    if (rel === '404.astro') return '/404.html';
    if (/\.(ts|js)$/.test(rel)) return '/' + rel.replace(/\.(ts|js)$/, '');
    if (rel.endsWith('/index.astro')) return '/' + rel.slice(0, -'index.astro'.length);
    return '/' + rel.replace(/\.astro$/, '') + '/';
  });
}

function parseBookId(agentsPath) {
  if (!existsSync(agentsPath)) return null;
  const text = readFileSync(agentsPath, 'utf8');
  const m = text.match(/^\[ID:([^\]]+)\]$/m);
  return m ? m[1].trim() : null;
}

function inferGroup(componentName, source) {
  if (/^(Header|Footer|Nav|SiteHeader|SiteFooter|TopBar|Masthead|Breadcrumb|Skip)/i.test(componentName)) {
    return 'chrome';
  }
  if (/^(AdSlot|BuyButton|Sponsor|Checkout|Pay)/i.test(componentName)) {
    return 'monetization';
  }
  if (/Hero/i.test(componentName)) {
    return 'hero';
  }
  if (
    /(Calc|Estimator|Builder|Console|Loupe|Switch|Switcher|Morph|Planner|Prover|Scrubber|Filter|Tester|Triage|Split|Splitter|Quoter|Playground|Simulator|Explorer|Matrix|Drawer|Picker|Toggle|Inspector)/i.test(
      componentName,
    ) ||
    /<script\b/i.test(source)
  ) {
    return 'interactive';
  }
  if (
    /(Mark|Logo|Plate|Diagram|Art|Svg|Portrait|Silhouette|Dither|Seal|Graph|Map|Illustration|Ornament|Elevation|Blueprint|Schematic|Diorama|Swatch|Specimen)/i.test(
      componentName,
    )
  ) {
    return 'art';
  }
  if (/(Card|Row|Table|Grid|Section|Strip|Band|Faq|Accordion|Timeline|Pricing|Tier|Quote|Stat|Ledger)/i.test(componentName)) {
    return 'section';
  }
  return 'ui';
}

function parseProps(frontmatter) {
  if (!frontmatter) return [];
  const props = new Set();
  const iface = frontmatter.match(/(?:interface|type)\s+Props\s*=?\s*\{([\s\S]*?)\n\}/);
  if (iface) {
    for (const line of iface[1].split('\n')) {
      const m = line.trim().match(/^([a-zA-Z_][a-zA-Z0-9_]*)\??\s*:/);
      if (m) props.add(m[1]);
    }
  }
  const destruct = frontmatter.match(/const\s*\{([^}]+)\}\s*=\s*Astro\.props/);
  if (destruct) {
    for (const raw of destruct[1].split(',')) {
      const cleaned = raw.split('=')[0].split(':')[0].trim();
      if (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(cleaned)) props.add(cleaned);
    }
  }
  return [...props];
}

function parseComponentBlock(repoRoot, slug, filePath) {
  const src = readFileSync(filePath, 'utf8');
  const fileBase = basename(filePath, extname(filePath));
  const fmMatch = src.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const frontmatter = fmMatch ? fmMatch[1] : '';

  const tagMatch = src.match(/@block\s+([a-z0-9-]+)\/([a-z0-9-]+)\/([A-Za-z0-9_-]+)(?:\s+—?\s*([^\n*]+))?/);
  const annotated = Boolean(tagMatch);
  const group = tagMatch ? tagMatch[2] : inferGroup(fileBase, src);
  const name = tagMatch ? tagMatch[3] : fileBase;
  const note = tagMatch && tagMatch[4] ? tagMatch[4].trim() : null;

  const imports = [...frontmatter.matchAll(/from\s+['"](\.[^'"]+)['"]/g)].map((m) => m[1]);
  const hasClientScript = /<script\b/i.test(src);
  const hasSvg = /<svg\b/i.test(src);
  const lines = src.replace(/\r\n/g, '\n').split('\n').length;

  return {
    id: `${slug}/${group}/${name}`,
    template: slug,
    group,
    name,
    annotated,
    ...(note ? { note } : {}),
    path: relative(repoRoot, filePath).replace(/\\/g, '/'),
    props: parseProps(frontmatter),
    imports,
    hasClientScript,
    hasSvg,
    lines,
  };
}

export function buildBlockIndex(repoRoot = defaultRoot) {
  const templatesPath = join(repoRoot, 'templates.json');
  const registered = existsSync(templatesPath) ? JSON.parse(readFileSync(templatesPath, 'utf8')) : [];
  const byName = new Map(registered.map((entry) => [entry.name, entry]));

  const templatesDir = join(repoRoot, 'templates');
  const diskDirs = existsSync(templatesDir)
    ? readdirSync(templatesDir).filter((d) => statSync(join(templatesDir, d)).isDirectory())
    : [];

  // Preserve templates.json ordering first, then include any not-yet-registered template folders on disk.
  const slugs = [
    ...registered.map((t) => t.name).filter((n) => diskDirs.includes(n)),
    ...diskDirs.filter((d) => !byName.has(d)).sort(),
  ];

  const dnas = [];
  const blocks = [];

  for (const slug of slugs) {
    const tplDir = join(templatesDir, slug);
    const meta = byName.get(slug) || null;
    const { demoBrand, tagline } = parseSiteConfig(join(tplDir, 'src', 'site.config.ts'));
    const { colorScheme, fontPackages, tokens } = parseGlobalCss(join(tplDir, 'src', 'styles', 'global.css'));
    const collections = parseCollections(tplDir);
    const routes = parseRoutes(tplDir);
    const engineeringBookId = parseBookId(join(tplDir, 'AGENTS.md'));

    const componentFiles = walkFiles(join(tplDir, 'src', 'components'), (f) => f.endsWith('.astro'));
    const tplBlocks = componentFiles.map((file) => parseComponentBlock(repoRoot, slug, file));
    blocks.push(...tplBlocks);

    dnas.push({
      slug,
      registered: Boolean(meta),
      title: meta?.title ?? slug[0].toUpperCase() + slug.slice(1),
      demoBrand,
      tagline,
      kind: meta?.kind ?? null,
      earns: meta?.earns ?? null,
      signature: meta?.signature ?? null,
      demo: meta?.demo ?? `https://${slug}.templatecopy.com/`,
      version: meta?.version ?? '1.0.0',
      engineeringBookId,
      colorScheme,
      fontPackages,
      tokens,
      collections,
      routes,
      routeCount: routes.length,
      blockCount: tplBlocks.length,
    });
  }

  const groups = {};
  for (const b of blocks) groups[b.group] = (groups[b.group] || 0) + 1;

  return {
    schema: 'templatecopy.blocks/v1',
    stats: {
      templateCount: dnas.length,
      registeredCount: dnas.filter((d) => d.registered).length,
      blockCount: blocks.length,
      annotatedBlockCount: blocks.filter((b) => b.annotated).length,
      interactiveBlockCount: blocks.filter((b) => b.hasClientScript).length,
      svgArtBlockCount: blocks.filter((b) => b.hasSvg).length,
      groups,
    },
    dnas,
    blocks,
  };
}

function formatSummary(catalog) {
  const lines = [];
  const { stats } = catalog;
  lines.push(
    `templatecopy block index (${catalog.schema}): ${stats.templateCount} template DNAs (${stats.registeredCount} in templates.json), ${stats.blockCount} Astro blocks`,
  );
  lines.push(
    `  interactive (<script>): ${stats.interactiveBlockCount}  |  inline SVG (<svg>): ${stats.svgArtBlockCount}  |  explicit @block tag: ${stats.annotatedBlockCount}`,
  );
  const groupPairs = Object.entries(stats.groups)
    .sort((a, b) => b[1] - a[1])
    .map(([k, v]) => `${k}:${v}`)
    .join('  ');
  lines.push(`  groups: ${groupPairs}`);
  lines.push('');
  lines.push('  SLUG         BRAND                  SCHEME       ROUTES  BLOCKS  BOOK ID');
  lines.push('  -----------  ---------------------  -----------  ------  ------  ---------------------------');
  for (const d of catalog.dnas) {
    const slug = d.slug.padEnd(11);
    const brand = (d.demoBrand || '-').slice(0, 21).padEnd(21);
    const scheme = d.colorScheme.slice(0, 11).padEnd(11);
    const routes = String(d.routeCount).padStart(6);
    const blk = String(d.blockCount).padStart(6);
    const book = d.engineeringBookId || '-';
    lines.push(`  ${slug}  ${brand}  ${scheme}  ${routes}  ${blk}  ${book}`);
  }
  return lines.join('\n');
}

function main(argv = process.argv.slice(2)) {
  let outFile = null;
  let summaryOnly = false;
  let filterTemplate = null;
  let filterGroup = null;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--summary' || arg === '-s') summaryOnly = true;
    else if (arg === '--out' || arg === '-o') outFile = argv[++i];
    else if (arg === '--template' || arg === '-t') filterTemplate = argv[++i];
    else if (arg === '--group' || arg === '-g') filterGroup = argv[++i];
    else if (arg === '--help' || arg === '-h') {
      console.log(
        'Usage: node scripts/index-blocks.mjs [--summary] [--out <file>] [--template <slug>] [--group <group>]',
      );
      return;
    }
  }

  const catalog = buildBlockIndex(defaultRoot);
  if (filterTemplate) {
    catalog.dnas = catalog.dnas.filter((d) => d.slug === filterTemplate);
    catalog.blocks = catalog.blocks.filter((b) => b.template === filterTemplate);
  }
  if (filterGroup) {
    catalog.blocks = catalog.blocks.filter((b) => b.group === filterGroup);
  }

  if (outFile) {
    const target = resolve(process.cwd(), outFile);
    writeFileSync(target, JSON.stringify(catalog, null, 2) + '\n');
    console.log(`index-blocks: wrote ${catalog.dnas.length} DNAs and ${catalog.blocks.length} blocks to ${target}`);
    return;
  }

  if (summaryOnly) {
    console.log(formatSummary(catalog));
    return;
  }

  process.stdout.write(JSON.stringify(catalog, null, 2) + '\n');
}

const self = fileURLToPath(import.meta.url).toLowerCase();
if (process.argv[1] && resolve(process.argv[1]).toLowerCase() === self) main();
