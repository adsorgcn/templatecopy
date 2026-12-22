/** Smarten straight ASCII quotes and double-hyphens in plain text fields. */
export function typo(input: string): string {
  return input
    .replace(/--/g, '—')
    .replace(/(^|[\s([{"'])'/g, '$1‘')
    .replace(/'/g, '’')
    .replace(/(^|[\s([‘'])"/g, '$1“')
    .replace(/"/g, '”');
}
