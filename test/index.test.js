import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculatePasswordStrength,
  containsLowercase,
  containsNumbers,
  containsSymbols,
  containsUppercase,
  estimateCrackTime,
  generateStrongPassword
} from '../src/index.js';

describe('character checks', () => {
  it('detects uppercase characters', () => {
    assert.equal(containsUppercase('Password'), true);
    assert.equal(containsUppercase('password'), false);
  });

  it('detects lowercase characters', () => {
    assert.equal(containsLowercase('PASSWORD'), false);
    assert.equal(containsLowercase('Password'), true);
  });

  it('detects numbers', () => {
    assert.equal(containsNumbers('Password1'), true);
    assert.equal(containsNumbers('Password'), false);
  });

  it('detects symbols', () => {
    assert.equal(containsSymbols('Password!'), true);
    assert.equal(containsSymbols('Password1'), false);
  });
});

describe('calculatePasswordStrength', () => {
  it('returns the documented result shape', () => {
    assert.deepEqual(calculatePasswordStrength('Senha@123'), {
      score: 82,
      strength: 'Strong',
      length: 9,
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: true
    });
  });

  it('classifies an empty password as very weak', () => {
    assert.deepEqual(calculatePasswordStrength(''), {
      score: 0,
      strength: 'Very Weak',
      length: 0,
      uppercase: false,
      lowercase: false,
      numbers: false,
      symbols: false
    });
  });

  it('rewards longer mixed passwords', () => {
    const result = calculatePasswordStrength('V3ry$trongPassword!2026');

    assert.equal(result.strength, 'Very Strong');
    assert.ok(result.score >= 85);
  });

  it('penalizes common passwords', () => {
    const result = calculatePasswordStrength('password');

    assert.equal(result.strength, 'Very Weak');
    assert.ok(result.score < 20);
  });

  it('throws for non-string passwords', () => {
    assert.throws(() => calculatePasswordStrength(123), TypeError);
  });
});

describe('estimateCrackTime', () => {
  it('returns a readable estimate', () => {
    assert.match(estimateCrackTime('Senha@123'), /seconds|minutes|hours|days|years/);
  });

  it('handles an empty password', () => {
    assert.equal(estimateCrackTime(''), 'instantly');
  });
});

describe('generateStrongPassword', () => {
  it('generates a password with the requested length and all character groups', () => {
    const password = generateStrongPassword(24);

    assert.equal(password.length, 24);
    assert.equal(containsUppercase(password), true);
    assert.equal(containsLowercase(password), true);
    assert.equal(containsNumbers(password), true);
    assert.equal(containsSymbols(password), true);
  });

  it('requires a minimum length of 8', () => {
    assert.throws(() => generateStrongPassword(7), RangeError);
  });
});
