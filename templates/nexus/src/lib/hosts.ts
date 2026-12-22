/**
 * 5-Host Config Morph engine.
 *
 * Generates vendor-neutral installation commands and configuration files across
 * five universal agent host profiles:
 *   1. cli  — Terminal CLI (`Terminal Agent`)
 *   2. json — JSON MCP Host (`Editor JSON Host`)
 *   3. toml — TOML Harness (`TOML Harness`)
 *   4. md   — Skill Markdown (`Skill Folder (.md)`)
 *   5. http — cURL / HTTP (`HTTP Stream Client`)
 */

export type HostId = 'cli' | 'json' | 'toml' | 'md' | 'http';

export interface HostProfile {
  id: HostId;
  label: string;
  shortLabel: string;
  profileName: string;
  fileHint: string;
}

export const HOST_PROFILES: readonly HostProfile[] = [
  {
    id: 'cli',
    label: 'Terminal CLI',
    shortLabel: 'CLI',
    profileName: 'Terminal Agent',
    fileHint: 'shell // terminal-agent',
  },
  {
    id: 'json',
    label: 'JSON MCP Host',
    shortLabel: 'JSON',
    profileName: 'Editor JSON Host',
    fileHint: '.agent/mcp.json',
  },
  {
    id: 'toml',
    label: 'TOML Harness',
    shortLabel: 'TOML',
    profileName: 'TOML Harness',
    fileHint: 'harness.toml',
  },
  {
    id: 'md',
    label: 'Skill Markdown',
    shortLabel: 'SKILL.md',
    profileName: 'Skill Folder (.md)',
    fileHint: '.agents/skills/<slug>/SKILL.md',
  },
  {
    id: 'http',
    label: 'cURL / HTTP',
    shortLabel: 'HTTP',
    profileName: 'HTTP Stream Client',
    fileHint: 'POST /v1/invoke (SSE)',
  },
] as const;

export interface MorphableSkill {
  slug: string;
  title: string;
  kind: 'Skill' | 'MCP Server' | 'Workflow';
  version: string;
  tokens: number;
  sha256: string;
  toolName: string;
  capabilities: {
    filesystem: 'none' | 'read-only' | 'workspace-write';
    network: 'none' | 'allowlist';
    networkHosts: string[];
    secrets: string[];
  };
  sampleArgs: Record<string, unknown>;
}

export interface HostSnippets {
  compact: string;
  full: string;
  filename: string;
}

export function buildHostSnippets(skill: MorphableSkill): Record<HostId, HostSnippets> {
  const shortSha = skill.sha256.slice(0, 12);
  const tomlKey = skill.slug.replace(/-/g, '_');
  const netPolicy =
    skill.capabilities.network === 'none'
      ? 'none'
      : skill.capabilities.networkHosts.join(',') || 'registry.example.org';
  const secretsList = skill.capabilities.secrets;
  const compactPayload = JSON.stringify({ tool: skill.toolName, arguments: skill.sampleArgs });

  const cliCompact = `skillloom add ${skill.slug}@${skill.version} --verify sha256:${shortSha}`;
  const cliFull = [
    `# Install verified ${skill.kind.toLowerCase()} into your Terminal Agent`,
    `skillloom add ${skill.slug}@${skill.version} \\`,
    `  --digest sha256:${shortSha} \\`,
    `  --fs ${skill.capabilities.filesystem} \\`,
    `  --net ${netPolicy}`,
  ].join('\n');

  const jsonObj = {
    mcpServers: {
      [skill.slug]: {
        command: 'skillloom-exec',
        args: ['run', `${skill.slug}@${skill.version}`, `--sha256=${shortSha}`],
        permissions: {
          filesystem: skill.capabilities.filesystem,
          network:
            skill.capabilities.network === 'none' ? 'none' : skill.capabilities.networkHosts,
          secrets: secretsList,
          maxContextTokens: skill.tokens,
        },
      },
    },
  };
  const jsonCompact = `skillloom config inject --format mcp-json ${skill.slug}@${skill.version}`;
  const jsonFull = JSON.stringify(jsonObj, null, 2);

  const tomlSecrets = secretsList.length ? `[${secretsList.map((s) => `"${s}"`).join(', ')}]` : '[]';
  const tomlCompact = `skillloom config inject --format harness-toml ${skill.slug}@${skill.version}`;
  const tomlFull = [
    `[servers.${tomlKey}]`,
    `package = "@skillloom/${skill.slug}"`,
    `version = "${skill.version}"`,
    `digest = "sha256:${shortSha}"`,
    `tool = "${skill.toolName}"`,
    `filesystem = "${skill.capabilities.filesystem}"`,
    `network = "${netPolicy}"`,
    `secrets = ${tomlSecrets}`,
    `context_budget_tokens = ${skill.tokens}`,
  ].join('\n');

  const mdCompact = `curl -fsSL https://registry.example.org/skills/${skill.slug}/SKILL.md -o .agents/skills/${skill.slug}/SKILL.md`;
  const mdFull = [
    `---`,
    `name: ${skill.slug}`,
    `version: ${skill.version}`,
    `kind: ${skill.kind.toLowerCase().replace(/\s+/g, '-')}`,
    `tokens: ${skill.tokens}`,
    `digest: sha256:${shortSha}`,
    `permissions:`,
    `  filesystem: ${skill.capabilities.filesystem}`,
    `  network: ${netPolicy}`,
    `---`,
    `Invoke \`${skill.toolName}\` with deterministic JSON output.`,
    ` curl -fsSL https://registry.example.org/skills/${skill.slug}/SKILL.md \\`,
    `   -o .agents/skills/${skill.slug}/SKILL.md`,
  ].join('\n');

  const httpCompact = `curl -N https://registry.example.org/v1/invoke/${skill.slug} -H "X-Digest: sha256:${shortSha}"`;
  const httpFull = [
    `curl -N -X POST https://registry.example.org/v1/invoke/${skill.slug} \\`,
    `  -H "Accept: text/event-stream" \\`,
    `  -H "Content-Type: application/json" \\`,
    `  -H "X-Skillloom-Digest: sha256:${shortSha}" \\`,
    `  -d '${compactPayload}'`,
  ].join('\n');

  return {
    cli: { compact: cliCompact, full: cliFull, filename: 'shell // terminal-agent' },
    json: { compact: jsonCompact, full: jsonFull, filename: '.agent/mcp.json' },
    toml: { compact: tomlCompact, full: tomlFull, filename: 'harness.toml' },
    md: { compact: mdCompact, full: mdFull, filename: `.agents/skills/${skill.slug}/SKILL.md` },
    http: { compact: httpCompact, full: httpFull, filename: 'POST /v1/invoke (HTTP Stream)' },
  };
}
