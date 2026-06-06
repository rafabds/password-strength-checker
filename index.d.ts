export type PasswordStrength = 'Very Weak' | 'Weak' | 'Medium' | 'Strong' | 'Very Strong';

export interface PasswordStrengthResult {
  score: number;
  strength: PasswordStrength;
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
}

export function calculatePasswordStrength(password: string): PasswordStrengthResult;
export function estimateCrackTime(password: string): string;
export function containsUppercase(password: string): boolean;
export function containsLowercase(password: string): boolean;
export function containsNumbers(password: string): boolean;
export function containsSymbols(password: string): boolean;
export function generateStrongPassword(length?: number): string;
