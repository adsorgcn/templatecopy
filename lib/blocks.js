/**
 * Modular Design DNA and Astro building-block catalog & extractor for Template Copy.
 *
 * Reads templates.json and templates/<slug>/ directly from disk with zero external
 * dependencies, zero network requests and zero environment reads. Used by:
 *   - `npx tplcopy blocks | dna | block` (bin/templatecopy.mjs)
 *   - `npx tplcopy mcp` (lib/mcp.js stdio Model Context Protocol server)
 *   - `node scripts/index-blocks.mjs` (repository block inventory CLI)
 *
 * MIT, Copyright (c) 2026 Eastsoft Inc.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, join, normalize, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const CANONICAL_GROUPS = [
  'chrome',
  'hero',
  'interactive',
  'section',
  'art',
  'monetization',
  'ui',
];

const defaultRoot = fileURLToPath(new URL('..', import.meta.url));

function walkFiles(dir, predicate = null) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const entry of readdirSync(dir)) {
    if (entry === 'node_modules' || entry === 'dist' || entry === '.astro' || entry === '.wrangler') continue;
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) out.push(...walkFiles(full, predicate));
    else if (!predicate || predicate(full)) out.push(full);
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

export function parseGlobalCss(cssPath) {
  if (!existsSync(cssPath)) {
    return {
      colorScheme: 'unknown',
      fontPackages: [],
      fontImports: [],
      themeBlock: '',
      tokens: { colors: {}, fonts: {}, typography: {}, easing: {}, all: {} },
    };
  }
  const css = readFileSync(cssPath, 'utf8');
  const fontImports = [...css.matchAll(/^@import\s+['"](@fontsource(?:-variable)?\/[^'"]+)['"];?/gm)].map(
    (m) => m[0],
  );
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
  const all = {};

  const themeMatch = css.match(/@theme\s*\{([\s\S]*?)\n\}/);
  const themeBlock = themeMatch ? `@theme {${themeMatch[1]}\n}` : '';
  if (themeMatch) {
    for (const m of themeMatch[1].matchAll(/(--[a-zA-Z0-9_-]+)\s*:\s*([^;]+);/g)) {
      const key = m[1].trim();
      const val = m[2].replace(/\s+/g, ' ').trim();
      all[key] = val;
      if (key.startsWith('--color-')) colors[key] = val;
      else if (key.startsWith('--font-')) fonts[key] = val;
      else if (key.startsWith('--text-')) typography[key] = val;
      else if (key.startsWith('--ease-')) easing[key] = val;
    }
  }
  // Also capture custom paper/root CSS tokens defined outside @theme (e.g. --paper-bg in multi-mode templates).
  for (const m of css.matchAll(/(--(?:paper|color|font)-[a-zA-Z0-9_-]+)\s*:\s*([^;}\n]+);/g)) {
    const key = m[1].trim();
    if (!(key in all)) all[key] = m[2].replace(/\s+/g, ' ').trim();
  }

  return {
    colorScheme,
    fontPackages,
    fontImports,
    themeBlock,
    tokens: { colors, fonts, typography, easing, all },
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

function extractSummary(frontmatter, inlineNote) {
  if (inlineNote) return inlineNote;
  if (!frontmatter) return '';
  for (const m of frontmatter.matchAll(/\/\*\*([\s\S]*?)\*\//g)) {
    const lines = m[1]
      .split('\n')
      .map((l) => l.replace(/^\s*\*\s?/, '').trim())
      .filter((l) => l && !l.startsWith('@block'));
    if (lines.length) return lines[0].slice(0, 180);
  }
  const single = frontmatter.match(/^\s*\/\/\s*(.+)$/m);
  return single ? single[1].trim().slice(0, 180) : '';
}

function extractCssTokens(src) {
  const found = new Set();
  for (const m of src.matchAll(/var\((--[a-zA-Z0-9_-]+)/g)) found.add(m[1]);
  return [...found].sort();
}

function inferGroup(fileBase, src) {
  if (/^(AdSlot|BuyButton|Sponsor|Checkout|Pay)/i.test(fileBase)) return 'monetization';
  if (
    /^(Header|Footer|Nav|SiteHeader|SiteFooter|TopBar|Masthead|Breadcrumbs?|Skip|Seo|Wordmark|Logo)$/i.test(
      fileBase,
    ) ||
    /Mark$/i.test(fileBase)
  ) {
    return 'chrome';
  }
  if (/Hero/i.test(fileBase)) return 'hero';
  if (
    /(Calc|Calculator|Estimator|Builder|Console|Loupe|Switch|Switcher|Morph|Planner|Prover|Verifier|Scrubber|Filter|Tester|Triage|Split|Splitter|Quoter|Playground|Simulator|Explorer|Drawer|Picker|Toggle|Inspector|Lab|Sandbox|Scope|Deck|Search|CopyKit)/i.test(
      fileBase,
    ) ||
    /<script\b/i.test(src)
  ) {
    return 'interactive';
  }
  if (
    /(Plate|Diagram|Art|Svg|Portrait|Silhouette|Dither|Seal|Graph|Map|Illustration|Ornament|Elevation|Blueprint|Schematic|Diorama|Swatch|Specimen|Glyph|Crest|Emblem|Avatar|Beam|Lux|LightStudy|Woodcut|Figure)/i.test(
      fileBase,
    )
  ) {
    return 'art';
  }
  if (
    /(Card|Cards|Row|Table|Matrix|Grid|Section|Strip|Band|Faq|Accordion|Timeline|Pricing|Tier|Quote|Stat|Ledger|PageHead|SectionHead|ChapterHeader|Newsletter|WallPlaque|Kinds|List)/i.test(
      fileBase,
    )
  ) {
    return 'section';
  }
  return 'ui';
}

function parseComponentBlock(repoRoot, slug, filePath) {
  const src = readFileSync(filePath, 'utf8');
  const fileBase = basename(filePath, extname(filePath));
  const fmMatch = src.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const frontmatter = fmMatch ? fmMatch[1] : '';

  const tagMatch = src.match(/@block\s+([a-z0-9-]+)\/([a-z0-9-]+)\/([A-Za-z0-9_-]+)(?:\s*(?:—|-|:)\s*([^\n*]+))?/);
  const annotated = Boolean(tagMatch);
  const group = tagMatch ? tagMatch[2] : inferGroup(fileBase, src);
  const name = tagMatch ? tagMatch[3] : fileBase;
  const summary = extractSummary(frontmatter, tagMatch && tagMatch[4] ? tagMatch[4].trim() : '');

  const imports = [...frontmatter.matchAll(/from\s+['"](\.[^'"]+)['"]/g)].map((m) => m[1]);
  const usesSiteConfig = imports.some((imp) => /(?:^|\/)site\.config(?:\.ts)?$/.test(imp));
  const hasClientScript = /<script\b/i.test(src);
  const hasSvg = /<svg\b/i.test(src);
  const lines = src.replace(/\r\n/g, '\n').split('\n').length;

  return {
    id: `${slug}/${group}/${name}`,
    template: slug,
    group,
    name,
    annotated,
    ...(summary ? { summary } : {}),
    path: relative(repoRoot, filePath).replace(/\\/g, '/'),
    props: parseProps(frontmatter),
    cssTokens: extractCssTokens(src),
    imports,
    usesSiteConfig,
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
    const hasDesignMd = existsSync(join(tplDir, 'DESIGN.md'));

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
      demo: meta?.demo ?? null,
      version: meta?.version ?? '1.0.0',
      engineeringBookId,
      hasDesignMd,
      colorScheme,
      fontPackages,
      tokens: {
        colors: tokens.colors,
        fonts: tokens.fonts,
        typography: tokens.typography,
        easing: tokens.easing,
      },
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

export function getDnaDetail(slug, repoRoot = defaultRoot) {
  const catalog = buildBlockIndex(repoRoot);
  const dna = catalog.dnas.find((d) => d.slug === slug);
  if (!dna) {
    throw new Error(
      `no template DNA named "${slug}". Available (${catalog.dnas.length}): ${catalog.dnas.map((d) => d.slug).join(', ')}`,
    );
  }
  const tplDir = join(repoRoot, 'templates', slug);
  const readOpt = (rel) => {
    const p = join(tplDir, rel);
    return existsSync(p) ? readFileSync(p, 'utf8') : '';
  };
  const cssInfo = parseGlobalCss(join(tplDir, 'src', 'styles', 'global.css'));

  return {
    ...dna,
    fontImports: cssInfo.fontImports,
    themeBlock: cssInfo.themeBlock,
    designMd: readOpt('DESIGN.md'),
    siteConfigSource: readOpt('src/site.config.ts'),
    contentConfigSource: readOpt('src/content.config.ts'),
    blocks: catalog.blocks.filter((b) => b.template === slug),
  };
}

export function searchBlocks(filters = {}, repoRoot = defaultRoot) {
  const catalog = buildBlockIndex(repoRoot);
  const dnaMap = new Map(catalog.dnas.map((d) => [d.slug, d]));
  const { template, group, query, interactiveOnly = false, svgOnly = false } = filters;

  const terms = query
    ? String(query)
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean)
    : [];

  return catalog.blocks.filter((b) => {
    if (template && b.template !== template) return false;
    if (group && b.group !== group) return false;
    if (interactiveOnly && !b.hasClientScript) return false;
    if (svgOnly && !b.hasSvg) return false;
    if (terms.length) {
      const dna = dnaMap.get(b.template);
      const rawHay = [
        b.id,
        b.name,
        b.group,
        b.template,
        b.summary || '',
        b.props.join(' '),
        dna?.kind?.en || '',
        dna?.kind?.zh || '',
        dna?.signature?.en || '',
        dna?.signature?.zh || '',
      ]
        .join(' ')
        .toLowerCase();
      const hay = `${rawHay} ${rawHay.replace(/-/g, '')}`;
      if (!terms.every((t) => hay.includes(t) || hay.includes(t.replace(/-/g, '')))) return false;
    }
    return true;
  });
}

function resolveLocalImport(fromFile, spec) {
  const base = resolve(dirname(fromFile), spec);
  const candidates = [base, `${base}.ts`, `${base}.js`, `${base}.mjs`, `${base}.astro`, `${base}.json`, join(base, 'index.ts')];
  for (const c of candidates) {
    if (existsSync(c) && statSync(c).isFile()) return c;
  }
  return null;
}

function collectLocalHelpers(tplSrcDir, entryFile) {
  const seen = new Set([normalize(entryFile)]);
  const queue = [entryFile];
  const helpers = [];

  while (queue.length) {
    const cur = queue.shift();
    const src = readFileSync(cur, 'utf8');
    for (const m of src.matchAll(/from\s+['"](\.[^'"]+)['"]/g)) {
      const target = resolveLocalImport(cur, m[1]);
      if (!target) continue;
      const norm = normalize(target);
      if (seen.has(norm)) continue;
      if (!norm.startsWith(normalize(tplSrcDir))) continue;
      const relToSrc = relative(tplSrcDir, norm).replace(/\\/g, '/');
      if (relToSrc === 'site.config.ts' || relToSrc === 'content.config.ts') continue;
      seen.add(norm);
      helpers.push({
        relToSrc,
        path: norm,
        source: readFileSync(norm, 'utf8'),
      });
      if (/\.(ts|js|mjs|astro)$/.test(norm)) queue.push(norm);
    }
  }
  return helpers;
}

export function resolveBlock(blockId, repoRoot = defaultRoot) {
  const catalog = buildBlockIndex(repoRoot);
  const exact = catalog.blocks.find((b) => b.id === blockId || b.id.toLowerCase() === String(blockId).toLowerCase());
  if (exact) return { block: exact, catalog };

  // Also support shorthand `<slug>/<ComponentName>` when unique inside that template.
  const parts = String(blockId).split('/');
  if (parts.length === 2) {
    const [slug, name] = parts;
    const matches = catalog.blocks.filter(
      (b) => b.template === slug && b.name.toLowerCase() === name.toLowerCase(),
    );
    if (matches.length === 1) return { block: matches[0], catalog };
  }
  throw new Error(
    `no block "${blockId}". Pass <template>/<group>/<ComponentName> (run "blocks" to list all ${catalog.blocks.length} blocks).`,
  );
}

export function getBlockDetail(blockId, repoRoot = defaultRoot) {
  const { block, catalog } = resolveBlock(blockId, repoRoot);
  const dna = catalog.dnas.find((d) => d.slug === block.template);
  const absFile = join(repoRoot, block.path);
  const source = readFileSync(absFile, 'utf8');
  const tplDir = join(repoRoot, 'templates', block.template);
  const cssInfo = parseGlobalCss(join(tplDir, 'src', 'styles', 'global.css'));

  const tokenDefaults = {};
  for (const tok of block.cssTokens) {
    if (tok in cssInfo.tokens.all) tokenDefaults[tok] = cssInfo.tokens.all[tok];
  }

  const rawHelpers = collectLocalHelpers(join(tplDir, 'src'), absFile);
  const helpers = rawHelpers.map((h) => ({
    relToSrc: h.relToSrc,
    path: relative(repoRoot, h.path).replace(/\\/g, '/'),
    source: h.source,
  }));

  return {
    block,
    dnaSummary: {
      slug: dna.slug,
      demoBrand: dna.demoBrand,
      colorScheme: dna.colorScheme,
      fontPackages: dna.fontPackages,
    },
    tokenDefaults,
    themeBlock: cssInfo.themeBlock,
    helpers,
    source,
  };
}

export function copyBlockToDir(blockId, destArg, opts = {}, repoRoot = defaultRoot) {
  const { withHelpers = true, overwrite = false } = opts;
  const detail = getBlockDetail(blockId, repoRoot);
  const target = resolve(destArg);
  const written = [];
  const skipped = [];

  const writeSafe = (outPath, content) => {
    if (existsSync(outPath) && !overwrite) {
      skipped.push(outPath);
      return;
    }
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, content);
    written.push(outPath);
  };

  if (target.endsWith('.astro')) {
    writeSafe(target, detail.source);
  } else {
    const looksLikeProjectRoot =
      existsSync(join(target, 'src')) || existsSync(join(target, 'package.json')) || existsSync(join(target, 'astro.config.mjs')) || existsSync(join(target, 'astro.config.ts'));
    const compFile = looksLikeProjectRoot
      ? join(target, 'src', 'components', `${detail.block.name}.astro`)
      : join(target, `${detail.block.name}.astro`);
    writeSafe(compFile, detail.source);

    if (withHelpers && detail.helpers.length) {
      const srcBase = looksLikeProjectRoot ? join(target, 'src') : target;
      for (const h of detail.helpers) {
        writeSafe(join(srcBase, h.relToSrc), h.source);
      }
    }
  }

  return {
    id: detail.block.id,
    written,
    skipped,
    fontPackages: detail.dnaSummary.fontPackages,
    tokenDefaults: detail.tokenDefaults,
    usesSiteConfig: detail.block.usesSiteConfig,
  };
}
