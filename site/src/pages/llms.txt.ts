/**
 * /llms.txt: the quick start as plain text for AI assistants: how each agent
 * installs Template Copy, the CLI, what is inside a template, how to add one,
 * and every template with its case page on templatecopy.com.
 */
import type { APIRoute } from 'astro';
import { site } from '../site.config';
import { library } from '../data/repo';
import {
  MAIN, REPO, NPM_URL, PKG, NODE_MIN, COPY_CREATE, NPX, MARKETPLACE_ADD, PLUGIN_INSTALL, BLOB, cmd,
} from '../data/cli';
import { abs } from '../lib/url';

export const GET: APIRoute = () => {
  const first = library[0]?.name ?? 'radar';
  const lines = [
    `# ${site.name} · ${site.edition}`,
    '',
    `> ${site.description}`,
    '',
    `This is the developer and agent quick start, published from the repository on GitHub Pages. To compare the templates and open their live demos, use the main site: ${MAIN}`,
    '',
    `Source: ${REPO}  npm: ${NPM_URL}  License: MIT, copyright ${site.year} ${site.company}  Node: ${NODE_MIN} or newer`,
    '',
    '## Copy a template',
    `- \`${cmd.create(first, 'my-site')}\` (runs the npm package ${PKG}), or \`${cmd.npx(first, 'my-site')}\`.`,
    '- Then `cd my-site`, `npm install`, `npm run dev`, and follow AGENTS.md in that folder.',
    '',
    '## Install in an agent',
    `- Claude Code: \`${MARKETPLACE_ADD}\`, then \`${PLUGIN_INSTALL}\`, then say "build a site: <the site you want>".`,
    `- CodeBuddy Code: the same two commands. WorkBuddy desktop: Skills panel, Upload skill, pick skills/templatecopy from a clone of ${REPO}.`,
    '- Codex and Hermes: start inside a clone; they read AGENTS.md. Gemini CLI reads GEMINI.md, which imports AGENTS.md. Inside a copied template, its own AGENTS.md takes over.',
    '- DeepSeek Harness: with the templatecopy skill in .dsh/skills/, say `建站：` followed by the site you want, e.g. `建站：AI 工具导航站`.',
    `- Any agent that reads files: paste the install block from ${abs('/#agents')}; it clones the repository and copies skills/templatecopy into the agent's own skills folder.`,
    '',
    '## CLI',
    `- \`${cmd.list}\`: list the templates (name, kind in English and Chinese, demo).`,
    `- \`${cmd.json}\`: print templates.json.`,
    `- \`${NPX} <name> [dir]\`: copy a template into dir (default ./<name>); the folder must be new or empty.`,
    `- \`${cmd.book}\`: print books/BOOK.md, the build book agents follow.`,
    `- \`${cmd.help}\`, \`${cmd.version}\`.`,
    '- A copy leaves out node_modules, dist, .astro, .wrangler, .DS_Store and .tmp*, and restores .gitignore from _gitignore.',
    '- Refusals exit 1 with one line on stderr: unknown name, folder not empty, too many arguments, unknown option.',
    '',
    '## Inside a template',
    '- src/site.config.ts: name, address, email, menus, forms, ad IDs, payment links. While url is https://example.com every page is noindex and robots.txt disallows everything.',
    '- src/content/: one file per entry; src/content.config.ts defines the fields and fails the build on a missing one.',
    '- AGENTS.md: the build book in I-Lang (STATE, FACT, OBJECTIVE, BOUNDARY, RULE, MODULE FILES/CONFIG/CONTENT/FLOW, RUBRIC, FALLBACK).',
    '- npm scripts: dev, build, preview, check, og, check:site, deploy.',
    '- `npm run check:site` checks the built site: meta tags, one h1, links, new-window outside links, no third-party assets, alt text, required pages.',
    '- `npm run deploy` builds and uploads dist/ to Cloudflare Workers (wrangler.jsonc). Credentials only in CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID.',
    '',
    '## Add a template',
    `- Follow MODULE{ADD_TEMPLATE} in ${BLOB('AGENTS.md')}: folder templates/<name>, required files, shared habits, one templates.json entry, BOOK.md mapping, both READMEs, then build, check:site and npm test.`,
    '- templates.json fields: name, title, kind{en,zh}, earns{en,zh}, signature{en,zh}, demo (https://<name>.templatecopy.com/), path (templates/<name>), version (x.y.z).',
    '',
    '## Templates',
    ...library.map(
      (t) => `- [${t.name}](${t.caseUrl}) (No. ${t.serial}, ${t.kind.en}): ${t.earns.en}. Live demo: ${t.demoUrl} Source: ${t.sourceUrl}`,
    ),
    '',
    '## Pages',
    `- [Quick start](${abs('/')})`,
    `- [CLI reference](${abs('/cli/')})`,
    `- [Anatomy of a template](${abs('/anatomy/')})`,
    `- [Add a template](${abs('/add-a-template/')})`,
    `- [Privacy](${abs('/privacy/')})`,
    `- [Sitemap](${abs('/sitemap-index.xml')})`,
    `- [All templates on templatecopy.com](${MAIN})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
