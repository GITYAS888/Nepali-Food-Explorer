// Validates the city/area field on the Nearby screen.
export type ValidationResult = { valid: true; value: string } | { valid: false; error: string };

// Validates the city/area field on the Nearby screen.
const HAS_LETTER = /[A-Za-zÀ-ɏऀ-ॿ]/;

export function validatePlaceName(input: string): ValidationResult {
  const value = input.trim().replace(/\s+/g, ' ');

  if (value.length === 0) {
    return { valid: false, error: 'Enter a city or area, for example Tampere.' };
  }
  if (value.length < 2) {
    return { valid: false, error: 'Enter at least 2 characters.' };
  }
  if (value.length > 60) {
    return { valid: false, error: 'That is too long. Use 60 characters or fewer.' };
  }
  if (!HAS_LETTER.test(value)) {
    return { valid: false, error: 'Use a place name with letters, not only numbers or symbols.' };
  }
  return { valid: true, value };
}
