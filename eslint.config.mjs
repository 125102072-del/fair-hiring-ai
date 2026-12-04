// @ts-check
import eslint from '@eslint/js';
import eslintConfigPrettier from 'eslint-config-prettier';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: ['**/node_modules/', '**/dist/', '**/build/', '**/.next/', '**/out/', '**/coverage/'],
  },
  eslint.configs.recommended,
  tseslint.configs.recommended,
  // Must stay last: disables stylistic rules that would conflict with Prettier.
  eslintConfigPrettier,
);
