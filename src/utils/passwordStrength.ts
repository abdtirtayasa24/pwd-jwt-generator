export type StrengthLabel = 'Very Weak' | 'Weak' | 'Reasonable' | 'Strong'

export type PasswordStrengthEstimate = {
  length: number
  charsetSize: number
  entropy: number
  strength: StrengthLabel
}

const COMMON_SYMBOLS_PATTERN = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?/~`"'\\]/u

export function estimatePasswordStrength(password: string): PasswordStrengthEstimate {
  const length = [...password].length

  if (length === 0) {
    return {
      length: 0,
      charsetSize: 0,
      entropy: 0,
      strength: 'Very Weak',
    }
  }

  const charsetSize = calculateCharsetSize(password)
  const entropy = roundToTwo(length * Math.log2(charsetSize))

  return {
    length,
    charsetSize,
    entropy,
    strength: classifyStrength(entropy),
  }
}

export function calculateCharsetSize(password: string): number {
  let charsetSize = 0

  if (/[a-z]/.test(password)) {
    charsetSize += 26
  }

  if (/[A-Z]/.test(password)) {
    charsetSize += 26
  }

  if (/[0-9]/.test(password)) {
    charsetSize += 10
  }

  if (COMMON_SYMBOLS_PATTERN.test(password)) {
    charsetSize += 32
  }

  if (containsOtherCharacters(password)) {
    charsetSize += 50
  }

  return charsetSize
}

function containsOtherCharacters(password: string): boolean {
  for (const character of password) {
    if (
      !/[a-z]/.test(character) &&
      !/[A-Z]/.test(character) &&
      !/[0-9]/.test(character) &&
      !COMMON_SYMBOLS_PATTERN.test(character)
    ) {
      return true
    }
  }

  return false
}

function classifyStrength(entropy: number): StrengthLabel {
  if (entropy >= 60) {
    return 'Strong'
  }

  if (entropy >= 36) {
    return 'Reasonable'
  }

  if (entropy >= 28) {
    return 'Weak'
  }

  return 'Very Weak'
}

function roundToTwo(value: number): number {
  return Math.round(value * 100) / 100
}
