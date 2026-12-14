// @ts-check
import eslint from '@eslint/js';
import eslintConfigPrettier from 'eslint-config-prettier';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    // A config object with only `ignores` is a global ignore.
    ignores: [
      '**/node_modules/',
      '**/dist/',
      '**/build/',
      '**/.next/',
      '**/out/',
      '**/coverage/',
      // Archived design prototype: reference material, not application code.
      'docs/design/',
    ],
  },
  eslint.configs.recommended,
  tseslint.configs.recommended,
  // Must stay last: disables stylistic rules that would conflict with Prettier.
  eslintConfigPrettier,
);
