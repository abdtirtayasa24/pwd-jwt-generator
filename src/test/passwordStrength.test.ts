import { describe, expect, it } from 'vitest'
import { estimatePasswordStrength } from '../utils/passwordStrength'

describe('password strength estimates', () => {
  it('returns the empty password estimate', () => {
    expect(estimatePasswordStrength('')).toEqual({
      length: 0,
      charsetSize: 0,
      entropy: 0,
      strength: 'Very Weak',
    })
  })

  it('calculates charset size from used character groups', () => {
    expect(estimatePasswordStrength('abcABC123!').charsetSize).toBe(94)
    expect(estimatePasswordStrength('abc').charsetSize).toBe(26)
    expect(estimatePasswordStrength('ABC').charsetSize).toBe(26)
    expect(estimatePasswordStrength('123').charsetSize).toBe(10)
    expect(estimatePasswordStrength('abc🙂').charsetSize).toBe(76)
  })

  it('rounds entropy and returns exact strength labels', () => {
    expect(estimatePasswordStrength('abc').strength).toBe('Very Weak')
    expect(estimatePasswordStrength('abcdef').strength).toBe('Weak')
    expect(estimatePasswordStrength('abcdefgh').strength).toBe('Reasonable')
    expect(estimatePasswordStrength('abcABC123!').strength).toBe('Strong')
    expect(estimatePasswordStrength('abcABC123!').entropy).toBe(65.55)
  })
})
