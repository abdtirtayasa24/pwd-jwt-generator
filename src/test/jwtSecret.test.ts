import { describe, expect, it, vi } from 'vitest'
import { generateJwtSecret, maskSecret, toBase64Url } from '../utils/jwtSecret'

describe('JWT Secret utilities', () => {
  it('encodes bytes as Base64URL without padding', () => {
    expect(toBase64Url(new Uint8Array([251, 255, 254]))).toBe('-__-')
    expect(toBase64Url(new Uint8Array([1]))).toBe('AQ')
  })

  it('generates secrets from selected bit length', () => {
    const secret = generateJwtSecret(256)

    expect(secret.bits).toBe(256)
    expect(secret.bytes).toBe(32)
    expect(secret.format).toBe('Base64URL')
    expect(secret.value).toMatch(/^[A-Za-z0-9_-]+$/)
  })

  it('does not use Math.random for JWT Secrets', () => {
    const spy = vi.spyOn(Math, 'random')

    generateJwtSecret(128)

    expect(spy).not.toHaveBeenCalled()
    spy.mockRestore()
  })

  it('masks secrets with first and last eight characters', () => {
    expect(maskSecret('12345678abcdefghijkl87654321')).toBe('12345678••••••••••••87654321')
  })
})
