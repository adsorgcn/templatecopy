/**
 * Turns typewriter quotes into typographic ones: it's → it’s, "word" → “word”.
 * Applied to every text field of the content collections, so files can be
 * written with plain keyboard quotes and still render properly.
 */
export function typo(text: string) {
  return text
    .replace(/(^|[\s([{\u2014-])"/g, '$1\u201C')
    .replace(/"/g, '\u201D')
    .replace(/(^|[\s([{\u2014-])'/g, '$1\u2018')
    .replace(/'/g, '\u2019');
}
