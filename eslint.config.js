import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import jsdoc from 'eslint-plugin-jsdoc';
import svelte from 'eslint-plugin-svelte';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';
import path from 'node:path';
import ts from 'typescript-eslint';

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore');

export default defineConfig(
  includeIgnoreFile(gitignorePath),
  js.configs.recommended,
  ts.configs.recommendedTypeChecked,
  svelte.configs.recommended,
  jsdoc.configs['flat/recommended-typescript'],
  prettier,
  svelte.configs.prettier,
  {
    languageOptions: {
      parserOptions: { projectService: true },
      globals: { ...globals.browser, ...globals.node },
    },
    linterOptions: { reportUnusedDisableDirectives: 'error' },
    rules: {
      // typescript-eslint recommends turning no-undef off in TypeScript projects.
      'no-undef': 'off',

      // Code quality, as in the browser extensions
      complexity: ['warn', 15],
      'max-depth': ['warn', 4],
      'max-nested-callbacks': ['warn', 3],
      'max-lines-per-function': ['warn', { max: 80, skipBlankLines: true, skipComments: true }],
      camelcase: ['warn', { properties: 'never' }],
      'prefer-const': ['warn', { destructuring: 'all' }],
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],

      // JSDoc: types come from TypeScript
      'jsdoc/require-param-description': 'off',
      'jsdoc/require-returns-description': 'off',
    },
  },
  {
    files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        extraFileExtensions: ['.svelte'],
        parser: ts.parser,
      },
    },
    rules: {
      // Svelte declares props with `let { … } = $props()`; the Svelte version of the rule knows that.
      'prefer-const': 'off',
      'svelte/prefer-const': ['warn', { destructuring: 'all' }],
      // resolve() takes route ids, which would give the English route folders. The site has no base
      // path, and href() (src/lib/i18n/routes.ts) builds the public path in each language.
      'svelte/no-navigation-without-resolve': ['error', { ignoreLinks: true }],
    },
  },
  {
    // JavaScript files have no other source of types than JSDoc.
    files: ['**/*.js'],
    rules: {
      'jsdoc/check-tag-names': ['warn', { typed: false }],
      'jsdoc/no-types': 'off',
    },
  },
  {
    // Passenger loads app.js with require(): the source is CommonJS and outside the TS project, and
    // it loads Node's modules with require() as well.
    files: ['**/*.cjs'],
    extends: [ts.configs.disableTypeChecked],
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  }
);
