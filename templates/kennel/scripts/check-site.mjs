#!/usr/bin/env node
// Static build auditor for this template (stdlib Node only).
import fs from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

const rootDir = resolve(process.argv[2] || '.');
const distDir = join(rootDir, 'dist');
const issues = [];

if (!fs.existsSync(distDir)) {
  console.error('Missing dist/ folder: run npm run build first.');
  process.exit(1);
}

function listAll(dir, acc = []) {
  for (const entry of fs.readdirSync(dir)) {
    const full = join(dir, entry);
    if (fs.statSync(full).isDirectory()) listAll(full, acc);
    else acc.push(full);
  }
  return acc;
}

const builtFiles = listAll(distDir);
const toWebPath = (p) => '/' + relative(distDir, p).split(sep).join('/');
const webPaths = new Set(builtFiles.map(toWebPath));

const cfgSrc = fs.readFileSync(join(rootDir, 'src', 'site.config.ts'), { encoding: 'utf8' });
const originMatch = cfgSrc.match(/url\s*:\s*['"`](https?:\/\/[^'"`]+)['"`]/);
const origin = originMatch ? originMatch[1].replace(/\/$/, '') : '';

function targetExists(href) {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean) return true;
  if (webPaths.has(clean)) return true;
  const trimmed = clean.replace(/\/$/, '');
  return webPaths.has(trimmed + '/index.html') || webPaths.has(trimmed + '.html');
}

function readAttr(tag, key) {
  const rx = new RegExp(`\\s${key}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
  const m = tag.match(rx);
  return m ? (m[2] ?? m[3] ?? m[4] ?? '') : null;
}

const htmlPages = builtFiles.filter((f) => f.endsWith('.html'));
for (const file of htmlPages) {
  const web = toWebPath(file);
  const doc = fs.readFileSync(file, { encoding: 'utf8' });
  const isNotFound = web.includes('404');

  if (!/<html[^>]+lang=["'][a-z]/i.test(doc)) issues.push(`${web}: missing html lang`);
  if (!/<title>[^<]+<\/title>/i.test(doc)) issues.push(`${web}: missing non-empty title`);
  const dTag = [...doc.matchAll(/<meta\b[^>]*>/gi)].find((x) => readAttr(x[0], 'name') === 'description');
  if (!dTag || (readAttr(dTag[0], 'content') || '').length < 24) issues.push(`${web}: meta description missing or too short`);
  const vTag = [...doc.matchAll(/<meta\b[^>]*>/gi)].find((x) => readAttr(x[0], 'name') === 'viewport');
  if (!vTag) issues.push(`${web}: missing viewport meta`);
  const hasCanon = [...doc.matchAll(/<link\b[^>]*>/gi)].some((x) => readAttr(x[0], 'rel') === 'canonical');
  const hasOgT = [...doc.matchAll(/<meta\b[^>]*>/gi)].some((x) => readAttr(x[0], 'property') === 'og:title');
  if (!isNotFound && !hasCanon) issues.push(`${web}: missing canonical link`);
  if (!isNotFound && !hasOgT) issues.push(`${web}: missing og:title`);

  const h1Count = (doc.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1) issues.push(`${web}: expected 1 h1, saw ${h1Count}`);
  if (/lorem ipsum/i.test(doc)) issues.push(`${web}: contains placeholder text`);

  for (const [tag] of doc.matchAll(/<a\b[^>]*>/gi)) {
    const href = readAttr(tag, 'href');
    if (!href) { issues.push(`${web}: empty anchor href`); continue; }
    if (/^(mailto:|tel:|#)/i.test(href)) continue;
    if (/^https?:\/\//i.test(href)) {
      if (origin && href.startsWith(origin)) {
        const local = href.slice(origin.length) || '/';
        if (!targetExists(local)) issues.push(`${web}: broken absolute internal link ${href}`);
      } else {
        const tgt = readAttr(tag, 'target');
        const relVal = (readAttr(tag, 'rel') || '').toLowerCase();
        if (tgt !== '_blank' || !relVal.includes('noopener')) issues.push(`${web}: external link missing _blank/noopener ${href}`);
      }
      continue;
    }
    const resolved = href.startsWith('/') ? href : new URL(href, 'http://local' + web).pathname;
    if (!targetExists(resolved)) issues.push(`${web}: broken internal link ${href}`);
  }

  for (const [tag] of doc.matchAll(/<(script|link|img|iframe)\b[^>]*>/gi)) {
    const asset = readAttr(tag, 'src') ?? (/^<link/i.test(tag) && /stylesheet|preload|icon/i.test(readAttr(tag, 'rel') || '') ? readAttr(tag, 'href') : null);
    if (asset && /^(https?:)?\/\//i.test(asset) && !(origin && asset.startsWith(origin)) && !asset.includes('googlesyndication.com')) {
      issues.push(`${web}: forbidden external asset ${asset}`);
    }
  }

  for (const [imgTag] of doc.matchAll(/<img\b[^>]*>/gi)) {
    if (readAttr(imgTag, 'alt') === null) issues.push(`${web}: image missing alt attribute`);
  }
}

for (const req of ['/robots.txt', '/sitemap-index.xml', '/llms.txt', '/404.html', '/favicon.svg']) {
  if (!webPaths.has(req)) issues.push(`dist: missing ${req}`);
}
for (const page of ['/about/', '/contact/', '/privacy/', '/terms/', '/refund/', '/shipping/']) {
  if (!targetExists(page)) issues.push(`dist: missing required route ${page}`);
}

if (issues.length > 0) {
  console.error(`Site check failed (${issues.length} issues):\n  ` + issues.join('\n  '));
  process.exit(1);
}
console.log(`Site check passed: ${htmlPages.length} HTML pages, ${builtFiles.length} total artifacts verified.`);
