/**
 * Zero-dependency, offline Stdio Model Context Protocol (MCP) server for Template Copy.
 *
 * Exposes all 36 template Design DNAs and 458 standardized Astro building blocks over
 * JSON-RPC 2.0 stdio (`npx tplcopy mcp`) with zero network calls, zero environment
 * reads and zero external dependencies.
 *
 * Tools:
 *   - list_dnas       list/filter the 36 template Design DNAs
 *   - get_dna         get a template's full DESIGN.md, @theme CSS, site.config.ts & blocks
 *   - search_blocks   filter the 458 modular Astro blocks by group, template, query, interactivity or SVG
 *   - get_block       get a block's .astro source, Props, @theme token defaults & local helper modules
 *   - copy_template   scaffold a full template into an empty directory
 *   - copy_block      graft a single block (plus local helpers) into a target project folder
 *
 * MIT, Copyright (c) 2026 Eastsoft Inc.
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildBlockIndex,
  CANONICAL_GROUPS,
  copyBlockToDir,
  getBlockDetail,
  getDnaDetail,
  searchBlocks,
} from './blocks.js';

const defaultRoot = fileURLToPath(new URL('..', import.meta.url));
const SKIP = new Set(['node_modules', 'dist', '.astro', '.wrangler', '.DS_Store']);
const PACKED_GITIGNORE = '_gitignore';
const SUPPORTED_PROTOCOLS = new Set(['2024-11-05', '2025-03-26', '2025-06-18']);

export function copyTemplateTree(from, to) {
  mkdirSync(to, { recursive: true });
  const names = readdirSync(from);
  const hasGitignore = names.includes('.gitignore');
  let count = 0;
  for (const name of names) {
    if (SKIP.has(name) || name.startsWith('.tmp')) continue;
    const src = join(from, name);
    if (statSync(src).isDirectory()) {
      count += copyTemplateTree(src, join(to, name));
      continue;
    }
    if (name === PACKED_GITIGNORE) {
      if (!hasGitignore) copyFileSync(src, join(to, '.gitignore'));
      count += hasGitignore ? 0 : 1;
      continue;
    }
    copyFileSync(src, join(to, name));
    count += 1;
  }
  return count;
}

export function copyTemplateToDir(name, dirArg, repoRoot = defaultRoot) {
  const templates = JSON.parse(readFileSync(join(repoRoot, 'templates.json'), 'utf8'));
  const t = templates.find((x) => x.name === name);
  if (!t) {
    throw new Error(`no template named "${name}". Available: ${templates.map((x) => x.name).join(', ')}`);
  }
  const from = join(repoRoot, t.path);
  if (!existsSync(join(from, 'package.json'))) {
    throw new Error(`template files missing at ${from}`);
  }
  const target = resolve(dirArg || name);
  if (existsSync(target)) {
    if (!statSync(target).isDirectory()) throw new Error(`${target} exists and is not a folder`);
    if (readdirSync(target).length > 0) {
      throw new Error(`${target} is not empty. Pick a new folder name or empty this one first.`);
    }
  }
  const files = copyTemplateTree(from, target);
  return { template: t, target, files };
}

export const MCP_TOOLS = [
  {
    name: 'list_dnas',
    description:
      'List the 36 original Astro template Design DNAs in templatecopy (palette scheme, Fontsource font stack, @theme color tokens, site archetype, monetization model, signature interaction and block count).',
    inputSchema: {
      type: 'object',
      properties: {
        colorScheme: {
          type: 'string',
          enum: ['light', 'dark', 'multi-mode'],
          description: 'Optional filter by color scheme.',
        },
        query: {
          type: 'string',
          description: 'Optional keyword filter across template slug, industry kind, demo brand or signature interaction.',
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'get_dna',
    description:
      'Get the full Design DNA of one template: its DESIGN.md specification, Tailwind v4 @theme CSS tokens, self-hosted Fontsource imports, site.config.ts, content.config.ts, routes and modular blocks.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: {
          type: 'string',
          description: 'Template slug from list_dnas (e.g. "forge", "nexus", "canon", "monogram").',
        },
      },
      required: ['slug'],
      additionalProperties: false,
    },
  },
  {
    name: 'search_blocks',
    description:
      'Search and filter the 458 standardized Astro building blocks across all 36 templates by functional group (chrome, hero, interactive, section, art, monetization, ui), template slug, keyword, client interactivity or inline SVG.',
    inputSchema: {
      type: 'object',
      properties: {
        group: {
          type: 'string',
          enum: CANONICAL_GROUPS,
          description: 'Filter by canonical block group.',
        },
        template: {
          type: 'string',
          description: 'Filter to blocks from a specific template slug.',
        },
        query: {
          type: 'string',
          description: 'Case-insensitive search keywords matched against block ID, name, summary, props and template kind.',
        },
        interactiveOnly: {
          type: 'boolean',
          description: 'When true, only return blocks with client-side <script> interactivity.',
        },
        svgOnly: {
          type: 'boolean',
          description: 'When true, only return blocks containing inline <svg> vector illustrations or diagrams.',
        },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 500,
          description: 'Maximum number of blocks to return (default 60).',
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'get_block',
    description:
      'Get a modular Astro building block (<template>/<group>/<ComponentName>) including its full .astro source code, Props list, referenced @theme CSS token values, Fontsource packages and any local helper files it imports.',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Block ID such as "forge/interactive/ExplodedQuoter" or shorthand "forge/ExplodedQuoter".',
        },
        includeHelpers: {
          type: 'boolean',
          description: 'Include source code of transitive local helper files (../lib/* or child components). Default true.',
        },
      },
      required: ['id'],
      additionalProperties: false,
    },
  },
  {
    name: 'copy_template',
    description:
      'Copy a complete Astro template chassis into a new or empty local folder so you can customize its tokens, content and blocks.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: {
          type: 'string',
          description: 'Template slug to copy (e.g. "forge", "atelier", "nexus").',
        },
        dest: {
          type: 'string',
          description: 'Target empty directory path.',
        },
      },
      required: ['slug', 'dest'],
      additionalProperties: false,
    },
  },
  {
    name: 'copy_block',
    description:
      'Copy a single modular Astro building block (and optionally its missing local helper files) from any of the 36 templates directly into a target Astro site folder or .astro file path.',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Block ID such as "cipher/interactive/ProofVerifier" or "canon/interactive/BrandGovernanceLab".',
        },
        dest: {
          type: 'string',
          description: 'Target project root directory, components folder, or explicit .astro file path.',
        },
        withHelpers: {
          type: 'boolean',
          description: 'Also copy missing local helper modules (src/lib/* or child .astro files). Default true.',
        },
        overwrite: {
          type: 'boolean',
          description: 'Overwrite existing files at dest if present. Default false.',
        },
      },
      required: ['id', 'dest'],
      additionalProperties: false,
    },
  },
];

function executeTool(name, args = {}, repoRoot = defaultRoot) {
  if (name === 'list_dnas') {
    const catalog = buildBlockIndex(repoRoot);
    let dnas = catalog.dnas;
    if (args.colorScheme) dnas = dnas.filter((d) => d.colorScheme === args.colorScheme);
    if (args.query) {
      const terms = String(args.query).toLowerCase().split(/\s+/).filter(Boolean);
      dnas = dnas.filter((d) => {
        const hay = [
          d.slug,
          d.title,
          d.demoBrand || '',
          d.tagline || '',
          d.kind?.en || '',
          d.kind?.zh || '',
          d.signature?.en || '',
          d.signature?.zh || '',
        ]
          .join(' ')
          .toLowerCase();
        return terms.every((t) => hay.includes(t));
      });
    }
    return {
      count: dnas.length,
      dnas: dnas.map((d) => ({
        slug: d.slug,
        title: d.title,
        demoBrand: d.demoBrand,
        tagline: d.tagline,
        colorScheme: d.colorScheme,
        fontPackages: d.fontPackages,
        colors: d.tokens.colors,
        kind: d.kind,
        earns: d.earns,
        signature: d.signature,
        routeCount: d.routeCount,
        blockCount: d.blockCount,
      })),
    };
  }

  if (name === 'get_dna') {
    return getDnaDetail(String(args.slug || ''), repoRoot);
  }

  if (name === 'search_blocks') {
    const limit = Number.isInteger(args.limit) ? Math.min(Math.max(args.limit, 1), 500) : 60;
    const matches = searchBlocks(
      {
        group: args.group,
        template: args.template,
        query: args.query,
        interactiveOnly: Boolean(args.interactiveOnly),
        svgOnly: Boolean(args.svgOnly),
      },
      repoRoot,
    );
    return {
      totalMatches: matches.length,
      returned: Math.min(matches.length, limit),
      blocks: matches.slice(0, limit),
    };
  }

  if (name === 'get_block') {
    const detail = getBlockDetail(String(args.id || ''), repoRoot);
    if (args.includeHelpers === false) {
      return {
        ...detail,
        helpers: detail.helpers.map(({ relToSrc, path }) => ({ relToSrc, path })),
      };
    }
    return detail;
  }

  if (name === 'copy_template') {
    const res = copyTemplateToDir(String(args.slug || ''), String(args.dest || ''), repoRoot);
    return {
      slug: res.template.name,
      title: res.template.title,
      target: res.target,
      filesCopied: res.files,
      engineeringBook: join(res.target, 'AGENTS.md'),
    };
  }

  if (name === 'copy_block') {
    return copyBlockToDir(
      String(args.id || ''),
      String(args.dest || ''),
      {
        withHelpers: args.withHelpers !== false,
        overwrite: Boolean(args.overwrite),
      },
      repoRoot,
    );
  }

  throw new Error(`Unknown MCP tool "${name}". Available tools: ${MCP_TOOLS.map((t) => t.name).join(', ')}`);
}

export function handleMcpRequest(msg, repoRoot = defaultRoot) {
  if (!msg || typeof msg !== 'object' || msg.jsonrpc !== '2.0') {
    return {
      jsonrpc: '2.0',
      id: msg?.id ?? null,
      error: { code: -32600, message: 'Invalid JSON-RPC 2.0 request' },
    };
  }

  // Notifications carry no id and must not receive a response.
  if (msg.id === undefined) return null;

  const pkg = JSON.parse(readFileSync(join(repoRoot, 'package.json'), 'utf8'));
  const { id, method, params = {} } = msg;

  try {
    if (method === 'initialize') {
      const requested = String(params.protocolVersion || '');
      const protocolVersion = SUPPORTED_PROTOCOLS.has(requested) ? requested : '2024-11-05';
      return {
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion,
          capabilities: {
            tools: {},
            resources: {},
          },
          serverInfo: {
            name: 'templatecopy',
            version: pkg.version,
          },
        },
      };
    }

    if (method === 'ping') {
      return { jsonrpc: '2.0', id, result: {} };
    }

    if (method === 'tools/list') {
      return { jsonrpc: '2.0', id, result: { tools: MCP_TOOLS } };
    }

    if (method === 'tools/call') {
      try {
        const payload = executeTool(params.name, params.arguments || {}, repoRoot);
        return {
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }],
          },
        };
      } catch (toolErr) {
        return {
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: String(toolErr.message || toolErr) }],
            isError: true,
          },
        };
      }
    }

    if (method === 'resources/list') {
      return {
        jsonrpc: '2.0',
        id,
        result: {
          resources: [
            {
              uri: 'templatecopy://templates.json',
              name: 'templates.json',
              description: 'Index of all 36 original Astro templates',
              mimeType: 'application/json',
            },
            {
              uri: 'templatecopy://books/BOOK.md',
              name: 'BOOK.md',
              description: 'I-Lang v5.0 master site-building engineering book',
              mimeType: 'text/markdown',
            },
            {
              uri: 'templatecopy://blocks/catalog.json',
              name: 'blocks/catalog.json',
              description: 'Full catalog of 36 Design DNAs and 458 modular Astro building blocks',
              mimeType: 'application/json',
            },
          ],
        },
      };
    }

    if (method === 'resources/read') {
      const uri = String(params.uri || '');
      let text;
      let mimeType = 'application/json';
      if (uri === 'templatecopy://templates.json') {
        text = readFileSync(join(repoRoot, 'templates.json'), 'utf8');
      } else if (uri === 'templatecopy://books/BOOK.md') {
        text = readFileSync(join(repoRoot, 'books', 'BOOK.md'), 'utf8');
        mimeType = 'text/markdown';
      } else if (uri === 'templatecopy://blocks/catalog.json') {
        text = JSON.stringify(buildBlockIndex(repoRoot), null, 2);
      } else {
        return {
          jsonrpc: '2.0',
          id,
          error: { code: -32602, message: `Unknown resource URI: ${uri}` },
        };
      }
      return {
        jsonrpc: '2.0',
        id,
        result: {
          contents: [{ uri, mimeType, text }],
        },
      };
    }

    return {
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Method not found: ${method}` },
    };
  } catch (err) {
    return {
      jsonrpc: '2.0',
      id,
      error: { code: -32603, message: String(err.message || err) },
    };
  }
}

export function startMcpStdioServer(repoRoot = defaultRoot) {
  let buf = Buffer.alloc(0);
  let framing = null; // 'line' or 'content-length'

  const send = (obj) => {
    if (!obj) return;
    const json = JSON.stringify(obj);
    if (framing === 'content-length') {
      const byteLen = Buffer.byteLength(json, 'utf8');
      process.stdout.write(`Content-Length: ${byteLen}\r\n\r\n${json}`);
    } else {
      process.stdout.write(json + '\n');
    }
  };

  const dispatchRaw = (rawText) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      send({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error' },
      });
      return;
    }
    if (Array.isArray(parsed)) {
      const responses = parsed.map((item) => handleMcpRequest(item, repoRoot)).filter(Boolean);
      if (responses.length) send(responses);
    } else {
      send(handleMcpRequest(parsed, repoRoot));
    }
  };

  const drain = () => {
    while (buf.length > 0) {
      if (!framing) {
        const preview = buf.subarray(0, Math.min(buf.length, 32)).toString('utf8').trimStart();
        if (!preview) return;
        framing = /^Content-Length:/i.test(preview) ? 'content-length' : 'line';
      }

      if (framing === 'content-length') {
        const sepIdx = buf.indexOf('\r\n\r\n');
        if (sepIdx < 0) return;
        const header = buf.subarray(0, sepIdx).toString('utf8');
        const m = header.match(/Content-Length:\s*(\d+)/i);
        if (!m) {
          buf = buf.subarray(sepIdx + 4);
          continue;
        }
        const len = Number(m[1]);
        const bodyStart = sepIdx + 4;
        if (buf.length < bodyStart + len) return;
        const body = buf.subarray(bodyStart, bodyStart + len).toString('utf8');
        buf = buf.subarray(bodyStart + len);
        dispatchRaw(body);
      } else {
        const nlIdx = buf.indexOf(0x0a);
        if (nlIdx < 0) return;
        const line = buf.subarray(0, nlIdx).toString('utf8');
        buf = buf.subarray(nlIdx + 1);
        dispatchRaw(line);
      }
    }
  };

  process.stdin.on('data', (chunk) => {
    buf = Buffer.concat([buf, Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)]);
    drain();
  });
}
