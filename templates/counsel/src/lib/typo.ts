/**
 * Converts straight typewriter quotes into editorial typographic quotes across collection text fields.
 */
export function typo(text: string) {
  return text
    .replace(/(^|[\s([{\u2014-])"/g, '$1\u201C')
    .replace(/"/g, '\u201D')
    .replace(/(^|[\s([{\u2014-])'/g, '$1\u2018')
    .replace(/'/g, '\u2019');
}
