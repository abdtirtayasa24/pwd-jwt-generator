export const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz'
export const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
export const NUMBERS = '0123456789'
export const SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?'

const WORDS = [
  'river',
  'moon',
  'coffee',
  'sun',
  'banana',
  'sky',
  'cedar',
  'ember',
  'pixel',
  'nova',
  'forest',
  'stone',
  'signal',
  'orbit',
  'canvas',
  'meadow',
  'anchor',
  'copper',
  'harbor',
  'willow',
  'echo',
  'summit',
  'violet',
  'maple',
]

const CONSONANTS = 'bcdfghjklmnprstvwxyz'
const VOWELS = 'aeiou'

export type RandomPasswordOptions = {
  length: number
  includeNumbers: boolean
  includeSymbols: boolean
}

export type MemorablePasswordOptions = {
  length: number
  capitalizeFirst: boolean
  useFullWords: boolean
}

export function getRandomBytes(length: number): Uint8Array {
  if (!Number.isInteger(length) || length < 0) {
    throw new Error('Byte length must be a non-negative integer')
  }

  const bytes = new Uint8Array(length)
  globalThis.crypto.getRandomValues(bytes)
  return bytes
}

export function secureRandomInt(maxExclusive: number): number {
  if (!Number.isInteger(maxExclusive) || maxExclusive <= 0) {
    throw new Error('Maximum must be a positive integer')
  }

  const maxUint32 = 0xffffffff
  const limit = maxUint32 - (maxUint32 % maxExclusive)
  const bytes = new Uint32Array(1)

  let value = 0
  do {
    globalThis.crypto.getRandomValues(bytes)
    value = bytes[0]
  } while (value >= limit)

  return value % maxExclusive
}

export function randomCharacter(characters: string): string {
  if (characters.length === 0) {
    throw new Error('Character set must not be empty')
  }

  return characters[secureRandomInt(characters.length)]
}

function shuffleSecurely(values: string[]): string[] {
  const shuffled = [...values]

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = secureRandomInt(index + 1)
    const current = shuffled[index]
    shuffled[index] = shuffled[swapIndex]
    shuffled[swapIndex] = current
  }

  return shuffled
}

export function generateRandomPassword(options: RandomPasswordOptions): string {
  const length = clampInteger(options.length, 4, 100)
  const classes = [LOWERCASE, UPPERCASE]

  if (options.includeNumbers) {
    classes.push(NUMBERS)
  }

  if (options.includeSymbols) {
    classes.push(SYMBOLS)
  }

  if (length < classes.length) {
    throw new Error('Length is too short for enabled character classes')
  }

  const allCharacters = classes.join('')
  const requiredCharacters = classes.map((characters) => randomCharacter(characters))
  const remainingCharacters = Array.from({ length: length - requiredCharacters.length }, () =>
    randomCharacter(allCharacters),
  )

  return shuffleSecurely([...requiredCharacters, ...remainingCharacters]).join('')
}

export function generateMemorablePassword(options: MemorablePasswordOptions): string {
  const length = clampInteger(options.length, 4, 15)
  const value = options.useFullWords ? generateWordPassword(length) : generateSyllablePassword(length)

  if (!options.capitalizeFirst || value.length === 0) {
    return value
  }

  return value[0].toUpperCase() + value.slice(1)
}

function generateWordPassword(maxLength: number): string {
  const candidates = WORDS.filter((word) => word.length <= maxLength)
  const fallbackWord = candidates.length > 0 ? candidates[secureRandomInt(candidates.length)] : WORDS[0]
  let output = ''
  let attempts = 0

  while (attempts < 12) {
    attempts += 1
    const fittingWords = WORDS.filter((word) => output.length + word.length <= maxLength)

    if (fittingWords.length === 0) {
      break
    }

    const word = fittingWords[secureRandomInt(fittingWords.length)]
    output += output.length === 0 ? word : capitalize(word)

    if (output.length >= Math.max(4, maxLength - 3) && secureRandomInt(2) === 0) {
      break
    }
  }

  return (output || fallbackWord).slice(0, maxLength)
}

function generateSyllablePassword(length: number): string {
  let output = ''

  for (let index = 0; index < length; index += 1) {
    output += randomCharacter(index % 2 === 0 ? CONSONANTS : VOWELS)
  }

  return output
}

export function generatePin(length: number): string {
  const digitCount = clampInteger(length, 4, 12)

  return Array.from({ length: digitCount }, () => randomCharacter(NUMBERS)).join('')
}

export function clampInteger(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min
  }

  return Math.min(max, Math.max(min, Math.round(value)))
}

function capitalize(value: string): string {
  return value.length === 0 ? value : value[0].toUpperCase() + value.slice(1)
}
