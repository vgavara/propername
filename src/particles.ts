/**
 * Particles that should remain lowercase unless at the start of a string.
 * Organized by cultural origin.
 */
export const PARTICLES = new Set<string>([
  // Dutch
  'van', 'de', 'den', 'der', 'ten', 'ter',
  // German
  'von', 'zu',
  // French / Italian / Spanish / Portuguese
  'di', 'da', 'del', 'della', 'degli', 'dei',
  'las', 'los', 'le', 'la', 'dos', 'das', 'e',
  // French / Italian elisions (split off before apostrophe: l', d')
  'l', 'd',
  // Welsh
  'ap', 'ab', 'ferch', 'verch',
  // Arabic (romanized)
  'al', 'el', 'bin', 'bint', 'ibn', 'abu',
  // Scottish
  'of',
]);
