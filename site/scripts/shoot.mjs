// Screenshots for this site: the first screen of every template, at the sizes in
// SHOTS (src/data/templates.ts).
//
//   npm run shots                       uses ../templates/<slug>/dist
//   npm run shots -- <templates-dir>    or any folder that holds <slug>/dist
//   npm run shots -- <dir> shelf        only the slugs you name
//
// Each template's built `dist` is served by a tiny static server on 127.0.0.1
// (ports 4511, 4512 …), opened in headless Chrome or Edge with reduced motion,
// and written to public/shots/ as AVIF and WebP in several widths.
// Build every template first (`npm run build` inside it). Set CHROME_PATH if the
// browser is somewhere unusual.
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync, mkdirSync } from 'node:fs';
import { join, extname, resolve, normalize, sep, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';
import { templates, SHOTS } from '../src/data/templates.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [dirArg, ...only] = process.argv.slice(2);
const templatesDir = resolve(dirArg || join(root, '..', 'templates'));
const out = join(root, 'public', 'shots');
mkdirSync(out, { recursive: true });

const browsers = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);
const executablePath = browsers.find((p) => existsSync(p));
if (!executablePath) {
  console.error('No Chrome or Edge found. Set CHROME_PATH to the browser executable.');
  process.exit(1);
}

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2',
  '.woff': 'font/woff', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.webmanifest': 'application/manifest+json',
};

/** Zero-dependency static server for one dist folder. */
function serve(dir, port) {
  const server = createServer((req, res) => {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let file = normalize(join(dir, path));
    if (!file.startsWith(dir)) { res.writeHead(403).end(); return; }
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    else if (!existsSync(file) && existsSync(file + '.html')) file += '.html';
    let status = 200;
    if (!existsSync(file)) { file = join(dir, '404.html'); status = 404; }
    if (!existsSync(file)) { res.writeHead(404).end('not found'); return; }
    res.writeHead(status, { 'Content-Type': TYPES[extname(file).toLowerCase()] || 'application/octet-stream' });
    createReadStream(file).pipe(res);
  });
  return new Promise((ok, fail) => server.once('error', fail).listen(port, '127.0.0.1', () => ok(server)));
}

const list = templates.filter((t) => !only.length || only.includes(t.slug));
const servers = [];
let browser;
try {
  for (const [i, t] of templates.entries()) {
    if (!list.includes(t)) continue;
    const dist = join(templatesDir, t.slug, 'dist');
    if (!existsSync(join(dist, 'index.html'))) throw new Error(`${dist} has no index.html; build the template first`);
    servers.push({ slug: t.slug, port: 4511 + i, server: await serve(dist + sep, 4511 + i) });
  }
  browser = await puppeteer.launch({ executablePath, headless: true, args: ['--hide-scrollbars', '--no-first-run'] });
  const page = await browser.newPage();
  await page.emulateMediaFeatures([
    { name: 'prefers-reduced-motion', value: 'reduce' },
    { name: 'prefers-color-scheme', value: 'light' },
  ]);

  for (const { slug, port } of servers) {
    for (const [kind, s] of Object.entries(SHOTS)) {
      const phone = kind === 'phone';
      await page.setViewport({ width: s.width, height: s.height, deviceScaleFactor: 2, isMobile: phone, hasTouch: phone });
      await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle0' });
      await page.evaluate(() => document.fonts.ready);
      await new Promise((r) => setTimeout(r, 900));
      const png = Buffer.from(await page.screenshot({ type: 'png' }));
      for (const w of s.widths) {
        const img = sharp(png).resize({ width: w });
        await img.clone().avif({ quality: 58, effort: 6 }).toFile(join(out, `${slug}-${kind}-${w}.avif`));
        await img.clone().webp({ quality: 80 }).toFile(join(out, `${slug}-${kind}-${w}.webp`));
      }
      console.log(`${slug} ${kind} ok`);
    }
  }
} finally {
  if (browser) await browser.close();
  for (const { server } of servers) server.close();
}
console.log(`wrote ${out}`);
