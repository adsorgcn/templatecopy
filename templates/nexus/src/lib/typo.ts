/**
 * Converts straight keyboard quotes into typographic quotes for prose fields.
 * Never apply to code snippets, JSON schemas or SHA-256 digests.
 */
export function typo(text: string) {
  return text
    .replace(/(^|[\s([{\u2014-])"/g, '$1\u201C')
    .replace(/"/g, '\u201D')
    .replace(/(^|[\s([{\u2014-])'/g, '$1\u2018')
    .replace(/'/g, '\u2019');
}
