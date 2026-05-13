import { getRandomBytes } from './random'

export type JwtSecret = {
  value: string
  bits: number
  bytes: number
  format: 'Base64URL'
}

export function generateJwtSecret(bits: number): JwtSecret {
  if (!Number.isInteger(bits) || bits < 32 || bits > 512 || bits % 8 !== 0) {
    throw new Error('JWT Secret bit length must be between 32 and 512 in steps of 8')
  }

  const bytes = bits / 8

  return {
    value: toBase64Url(getRandomBytes(bytes)),
    bits,
    bytes,
    format: 'Base64URL',
  }
}

export function toBase64Url(bytes: Uint8Array): string {
  let binary = ''

  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte)
  })

  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '')
}

export function maskSecret(secret: string): string {
  if (secret.length <= 16) {
    return '•'.repeat(secret.length)
  }

  return `${secret.slice(0, 8)}${'•'.repeat(12)}${secret.slice(-8)}`
}
