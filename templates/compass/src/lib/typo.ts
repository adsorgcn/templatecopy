/**
 * Converts straight typewriter quotes into typographic quotes across text fields,
 * while preserving prime symbols used in UTM / lat-lon coordinates (e.g. 46°14'N).
 */
export function typo(text: string) {
  return text
    .replace(/(\d)'([NSEW]\b)/g, '$1\u2032$2')
    .replace(/(^|[\s([{\u2014-])"/g, '$1\u201C')
    .replace(/"/g, '\u201D')
    .replace(/(^|[\s([{\u2014-])'/g, '$1\u2018')
    .replace(/'/g, '\u2019');
}
