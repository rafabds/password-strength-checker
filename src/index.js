import { randomInt } from 'node:crypto';

const UPPERCASE_REGEX = /[A-Z]/;
const LOWERCASE_REGEX = /[a-z]/;
const NUMBER_REGEX = /[0-9]/;
const SYMBOL_REGEX = /[^A-Za-z0-9]/;

const UPPERCASE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE_CHARS = 'abcdefghijklmnopqrstuvwxyz';
const NUMBER_CHARS = '0123456789';
const SYMBOL_CHARS = '!@#$%^&*()-_=+[]{};:,.<>?';
const PASSWORD_CHARS = `${UPPERCASE_CHARS}${LOWERCASE_CHARS}${NUMBER_CHARS}${SYMBOL_CHARS}`;

const COMMON_PASSWORDS = new Set([
  'password',
  '123456',
  '123456789',
  'qwerty',
  'abc123',
  'password1',
  'admin',
  'letmein',
  'welcome',
  'senha',
  'senha123'
]);

function assertPasswordString(password) {
  if (typeof password !== 'string') {
    throw new TypeError('Password must be a string.');
  }
}

function getCharacterPoolSize(password) {
  let poolSize = 0;

  if (containsUppercase(password)) poolSize += 26;
  if (containsLowercase(password)) poolSize += 26;
  if (containsNumbers(password)) poolSize += 10;
  if (containsSymbols(password)) poolSize += 32;

  return poolSize;
}

function hasRepeatedSequence(password) {
  return /(.)\1{2,}/.test(password);
}

function hasSimpleSequence(password) {
  const normalized = password.toLowerCase();
  const sequences = ['abcdefghijklmnopqrstuvwxyz', '0123456789', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

  return sequences.some((sequence) => {
    for (let index = 0; index <= sequence.length - 4; index += 1) {
      const part = sequence.slice(index, index + 4);
      const reversed = [...part].reverse().join('');

      if (normalized.includes(part) || normalized.includes(reversed)) {
        return true;
      }
    }

    return false;
  });
}

function clampScore(score) {
  return Math.max(0, Math.min(100, Math.round(score)));
}

function classifyScore(score) {
  if (score < 20) return 'Very Weak';
  if (score < 40) return 'Weak';
  if (score < 60) return 'Medium';
  if (score < 85) return 'Strong';
  return 'Very Strong';
}

function getRandomCharacter(characters) {
  return characters[randomInt(0, characters.length)];
}

function shuffleCharacters(characters) {
  const result = [...characters];

  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = randomInt(0, index + 1);
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }

  return result.join('');
}

/**
 * Checks whether a password contains at least one uppercase letter.
 *
 * @param {string} password Password to inspect.
 * @returns {boolean}
 */
export function containsUppercase(password) {
  assertPasswordString(password);
  return UPPERCASE_REGEX.test(password);
}

/**
 * Checks whether a password contains at least one lowercase letter.
 *
 * @param {string} password Password to inspect.
 * @returns {boolean}
 */
export function containsLowercase(password) {
  assertPasswordString(password);
  return LOWERCASE_REGEX.test(password);
}

/**
 * Checks whether a password contains at least one number.
 *
 * @param {string} password Password to inspect.
 * @returns {boolean}
 */
export function containsNumbers(password) {
  assertPasswordString(password);
  return NUMBER_REGEX.test(password);
}

/**
 * Checks whether a password contains at least one symbol.
 *
 * @param {string} password Password to inspect.
 * @returns {boolean}
 */
export function containsSymbols(password) {
  assertPasswordString(password);
  return SYMBOL_REGEX.test(password);
}

/**
 * Calculates a password strength score from 0 to 100.
 *
 * @param {string} password Password to analyze.
 * @returns {{
 *   score: number,
 *   strength: 'Very Weak' | 'Weak' | 'Medium' | 'Strong' | 'Very Strong',
 *   length: number,
 *   uppercase: boolean,
 *   lowercase: boolean,
 *   numbers: boolean,
 *   symbols: boolean
 * }}
 */
export function calculatePasswordStrength(password) {
  assertPasswordString(password);

  const length = password.length;
  const uppercase = containsUppercase(password);
  const lowercase = containsLowercase(password);
  const numbers = containsNumbers(password);
  const symbols = containsSymbols(password);
  const uniqueCharacters = new Set(password).size;
  let score = 0;
  score += Math.min(40, length * 4);
  score += uppercase ? 10 : 0;
  score += lowercase ? 10 : 0;
  score += numbers ? 10 : 0;
  score += symbols ? 15 : 0;
  score += Math.min(15, uniqueCharacters * 1.5);

  if (length < 8) score -= 15;
  if (length < 10) score -= 5;
  if (length < 12) score -= 8;
  if (COMMON_PASSWORDS.has(password.toLowerCase())) score -= 35;
  if (hasRepeatedSequence(password)) score -= 10;
  if (hasSimpleSequence(password)) score -= 10;

  const finalScore = clampScore(score);

  return {
    score: finalScore,
    strength: classifyScore(finalScore),
    length,
    uppercase,
    lowercase,
    numbers,
    symbols
  };
}

/**
 * Estimates how long an offline brute-force attack may take.
 *
 * @param {string} password Password to analyze.
 * @returns {string}
 */
export function estimateCrackTime(password) {
  assertPasswordString(password);

  if (password.length === 0) {
    return 'instantly';
  }

  const guessesPerSecond = 1_000_000_000;
  const poolSize = getCharacterPoolSize(password);
  const combinations = Math.pow(poolSize || 1, password.length);
  const averageSeconds = combinations / guessesPerSecond / 2;

  if (averageSeconds < 1) return 'less than 1 second';
  if (averageSeconds < 60) return `${Math.ceil(averageSeconds)} seconds`;
  if (averageSeconds < 3_600) return `${Math.ceil(averageSeconds / 60)} minutes`;
  if (averageSeconds < 86_400) return `${Math.ceil(averageSeconds / 3_600)} hours`;
  if (averageSeconds < 31_536_000) return `${Math.ceil(averageSeconds / 86_400)} days`;

  const years = averageSeconds / 31_536_000;
  if (years < 1_000) return `${Math.ceil(years)} years`;
  if (years < 1_000_000) return `${Math.ceil(years / 1_000)} thousand years`;
  if (years < 1_000_000_000) return `${Math.ceil(years / 1_000_000)} million years`;

  return `${Math.ceil(years / 1_000_000_000)} billion years`;
}

/**
 * Generates a strong password using uppercase, lowercase, numeric, and symbol characters.
 *
 * @param {number} [length=16] Desired password length.
 * @returns {string}
 */
export function generateStrongPassword(length = 16) {
  if (!Number.isInteger(length)) {
    throw new TypeError('Password length must be an integer.');
  }

  if (length < 8) {
    throw new RangeError('Password length must be at least 8 characters.');
  }

  const requiredCharacters = [
    getRandomCharacter(UPPERCASE_CHARS),
    getRandomCharacter(LOWERCASE_CHARS),
    getRandomCharacter(NUMBER_CHARS),
    getRandomCharacter(SYMBOL_CHARS)
  ];

  while (requiredCharacters.length < length) {
    requiredCharacters.push(getRandomCharacter(PASSWORD_CHARS));
  }

  return shuffleCharacters(requiredCharacters);
}
