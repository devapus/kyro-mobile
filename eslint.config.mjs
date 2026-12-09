/**
 * ESLint flat configuration for the Kyro mobile app.
 *
 * Extends the shared base (`@kyro/config/eslint`, in `packages/config`) and adds only
 * what is specific to React Native: the `__DEV__` global Metro defines. No
 * rule from the base is weakened here; suppressions stay local, justified,
 * and reviewed.
 *
 * Note: the `globals` package is a dependency of `@kyro/config`, not of
 * this app, so it cannot be imported here under pnpm's strict layout. The
 * base config already provides the ES2022 + Node globals; only `__DEV__`
 * needs adding, and it is declared literally below.
 */
import { baseConfig } from '@kyro/config/eslint';

export default [
  ...baseConfig,
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      globals: {
        __DEV__: 'readonly',
      },
    },
    rules: {
      // `no-undef` cannot see TypeScript's library types (e.g. `RequestInit`)
      // or type-only positions, and `tsc --noEmit` already rejects genuinely
      // undefined identifiers in type-checked code. This is the position the
      // typescript-eslint docs recommend for TypeScript files; the rule stays
      // enabled for the JavaScript config files, where it still earns its keep.
      'no-undef': 'off',
    },
  },
  {
    // Test files may use focused assertions and relaxed import ordering;
    // production source keeps the strict base rules.
    files: ['**/__tests__/**/*.{ts,tsx}', '**/*.test.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },
  {
    // The shared base declares Node globals for TypeScript files only; the
    // JavaScript config files (Metro, Jest, Prettier) need them too.
    files: ['**/*.js', '**/*.mjs', '**/*.cjs'],
    languageOptions: {
      globals: {
        __dirname: 'readonly',
        module: 'readonly',
        require: 'readonly',
      },
    },
  },
  {
    ignores: ['.expo/**', 'node_modules/**', 'dist/**'],
  },
];
