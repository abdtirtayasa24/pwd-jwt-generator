import { describe, expect, it, vi } from 'vitest'
import {
  generateMemorablePassword,
  generatePin,
  generateRandomPassword,
  secureRandomInt,
} from '../utils/random'

describe('secure random utilities', () => {
  it('selects integers within the requested exclusive maximum', () => {
    for (let index = 0; index < 200; index += 1) {
      const value = secureRandomInt(7)
      expect(value).toBeGreaterThanOrEqual(0)
      expect(value).toBeLessThan(7)
    }
  })

  it('does not use Math.random for generated secrets', () => {
    const spy = vi.spyOn(Math, 'random')

    generateRandomPassword({ length: 16, includeNumbers: true, includeSymbols: true })
    generateMemorablePassword({ length: 12, capitalizeFirst: true, useFullWords: true })
    generatePin(6)

    expect(spy).not.toHaveBeenCalled()
    spy.mockRestore()
  })

  it('guarantees each enabled character class in random mode', () => {
    const password = generateRandomPassword({
      length: 16,
      includeNumbers: true,
      includeSymbols: true,
    })

    expect(password).toMatch(/[a-z]/)
    expect(password).toMatch(/[A-Z]/)
    expect(password).toMatch(/[0-9]/)
    expect(password).toMatch(/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/)
  })

  it('respects memorable password maximum length', () => {
    for (let length = 4; length <= 15; length += 1) {
      expect(
        generateMemorablePassword({ length, capitalizeFirst: true, useFullWords: true }).length,
      ).toBeLessThanOrEqual(length)
      expect(
        generateMemorablePassword({ length, capitalizeFirst: false, useFullWords: false }).length,
      ).toBe(length)
    }
  })

  it('allows PIN leading zeroes and returns the requested digit length', () => {
    const original = globalThis.crypto.getRandomValues
    vi.spyOn(globalThis.crypto, 'getRandomValues').mockImplementation((array) => {
      const bytes = array as Uint8Array
      bytes.fill(0)
      return array
    })

    expect(generatePin(6)).toBe('000000')
    expect(globalThis.crypto.getRandomValues).toHaveBeenCalled()

    globalThis.crypto.getRandomValues = original
  })
})
