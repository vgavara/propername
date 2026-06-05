import { PARTICLES } from './particles';
import { applyPrefixRule } from './prefixes';

// Matches one or more word boundary characters: whitespace, hyphens, apostrophe variants
// Using a capture group so that split() preserves the delimiters in the result array
const BOUNDARY_RE = /([\s\-'\u2019\u02BC]+)/u;

function capitalizeWord(word: string): string {
  if (word.length === 0) return word;
  return word[0].toUpperCase() + word.slice(1).toLowerCase();
}

function processWord(word: string, isFirst: boolean): string {
  if (word.length === 0) return word;

  const lower = word.toLowerCase();

  // Particles stay lowercase unless they are the first word of the full string
  if (!isFirst && PARTICLES.has(lower)) {
    return lower;
  }

  // Mc / Mac prefix rule
  const prefixed = applyPrefixRule(lower);
  if (prefixed !== null) return prefixed;

  return capitalizeWord(word);
}

/**
 * Converts a human name string written in Latin script to proper name casing.
 *
 * @param name - The name string to convert.
 * @param trim - When `true` (default), leading/trailing whitespace is removed
 *   and internal runs of whitespace are collapsed to a single space before
 *   processing. Set to `false` to preserve all whitespace as-is.
 * @returns The name in proper case.
 *
 * @example
 * toNameCase('JOHN SMITH')             // → 'John Smith'
 * toNameCase('ludwig van beethoven')   // → 'Ludwig van Beethoven'
 * toNameCase('mcdonald')               // → 'McDonald'
 * toNameCase("o'brien")                // → "O'Brien"
 * toNameCase('  john  smith  ')        // → 'John Smith'
 * toNameCase('  john  smith  ', false) // → '  John  Smith  '
 */
export function toNameCase(name: string, trim = true): string {
  const processed = trim ? name.trim().replace(/\s+/g, ' ') : name;
  if (processed.length === 0) return processed;

  // Split by boundaries, keeping delimiters as separate elements
  const parts = processed.split(BOUNDARY_RE);
  let isFirstWord = true;

  return parts
    .map(part => {
      // Delimiter token — keep as-is, do not advance isFirstWord
      if (BOUNDARY_RE.test(part)) return part;
      // Empty part from split — skip without advancing isFirstWord
      if (part.length === 0) return part;

      const result = processWord(part, isFirstWord);
      isFirstWord = false;
      return result;
    })
    .join('');
}
