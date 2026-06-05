/**
 * Applies Mc/Mac prefix capitalization rules to a lowercase word.
 * Returns the properly cased word if a rule applies, or null otherwise.
 */
export function applyPrefixRule(lowerWord: string): string | null {
  // "mac" + at least one more character → MacXxx
  if (lowerWord.length > 3 && lowerWord.startsWith('mac')) {
    const rest = lowerWord.slice(3);
    return 'Mac' + rest[0].toUpperCase() + rest.slice(1);
  }
  // "mc" + at least one more character → McXxx
  if (lowerWord.length > 2 && lowerWord.startsWith('mc')) {
    const rest = lowerWord.slice(2);
    return 'Mc' + rest[0].toUpperCase() + rest.slice(1);
  }
  return null;
}
