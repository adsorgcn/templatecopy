/**
 * Turns typewriter quotes into typographic quotes: it's → it’s, "word" → “word”.
 * Applied to content collection text fields so plain ASCII quotes render cleanly.
 */
export function typo(text: string) {
  return text
    .replace(/(^|[\s([{\u2014-])"/g, '$1\u201C')
    .replace(/"/g, '\u201D')
    .replace(/(^|[\s([{\u2014-])'/g, '$1\u2018')
    .replace(/'/g, '\u2019');
}
