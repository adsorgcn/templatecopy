/**
 * Converts plain typewriter quotes into typographic quotes for prose fields.
 * Code snippets, hex roots and CLI flags remain untouched in raw z.string() fields.
 */
export function typo(text: string) {
  return text
    .replace(/(^|[\s([{\u2014-])"/g, '$1\u201C')
    .replace(/"/g, '\u201D')
    .replace(/(^|[\s([{\u2014-])'/g, '$1\u2018')
    .replace(/'/g, '\u2019');
}
