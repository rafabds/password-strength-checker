# password-strength-checker

A dependency-free JavaScript library for password strength analysis and strong password generation.

## Features

- Calculate a password strength score from `0` to `100`
- Return human-readable strength labels
- Estimate brute-force crack time
- Detect uppercase letters, lowercase letters, numbers, and symbols
- Generate strong random passwords with Node.js `crypto`
- JavaScript ES Modules
- TypeScript definitions included
- No external dependencies

## Requirements

- Node.js `>=18`

## Installation

```sh
npm install password-strength-checker
```

## Usage

```js
import {
  calculatePasswordStrength,
  estimateCrackTime,
  generateStrongPassword
} from 'password-strength-checker';

const result = calculatePasswordStrength('Senha@123');

console.log(result);
console.log(estimateCrackTime('Senha@123'));
console.log(generateStrongPassword(20));
```

Output:

```json
{
  "score": 82,
  "strength": "Strong",
  "length": 9,
  "uppercase": true,
  "lowercase": true,
  "numbers": true,
  "symbols": true
}
```

## API

### calculatePasswordStrength(password)

Analyzes a password and returns a strength report.

```js
calculatePasswordStrength('Senha@123');
```

Returns:

```ts
{
  score: number;
  strength: 'Very Weak' | 'Weak' | 'Medium' | 'Strong' | 'Very Strong';
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
}
```

Strength labels:

- `Very Weak`
- `Weak`
- `Medium`
- `Strong`
- `Very Strong`

### estimateCrackTime(password)

Returns a readable estimate of how long an offline brute-force attack may take.

```js
estimateCrackTime('Senha@123');
```

Example return values:

- `less than 1 second`
- `42 seconds`
- `8 hours`
- `3 years`
- `12 million years`

### containsUppercase(password)

Returns `true` when the password contains at least one uppercase letter.

```js
containsUppercase('Password');
```

### containsLowercase(password)

Returns `true` when the password contains at least one lowercase letter.

```js
containsLowercase('PASSWORD');
```

### containsNumbers(password)

Returns `true` when the password contains at least one number.

```js
containsNumbers('Password1');
```

### containsSymbols(password)

Returns `true` when the password contains at least one symbol.

```js
containsSymbols('Password!');
```

### generateStrongPassword(length)

Generates a strong password with uppercase letters, lowercase letters, numbers, and symbols.

```js
generateStrongPassword(16);
```

The default length is `16`. The minimum length is `8`.

## Online Tools

Password Generator:
https://utinix.com/pt/gerador-senhas

Password Strength Checker:
https://utinix.com/pt/forca-da-senha

## Development

Install dependencies:

```sh
npm install
```

Run tests:

```sh
npm test
```

This project intentionally has no runtime dependencies.

## Security Notes

Password strength scoring is an estimate, not a guarantee. Real-world password security also depends on breach exposure, reuse, storage practices, rate limiting, multi-factor authentication, and threat model.

Use `generateStrongPassword()` for random passwords. It uses Node.js `crypto.randomInt()` instead of `Math.random()`.

## License

MIT
