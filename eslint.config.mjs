// ESLint flat config combining TypeScript, Angular, and Prettier rules across the workspace.
import eslint from '@eslint/js';
import angular from 'angular-eslint';
import prettierConfig from 'eslint-config-prettier';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    // Ignore build artifacts, generated Storybook output, and dependencies.
    ignores: ['.angular/**', 'dist/**', 'node_modules/**', 'storybook-static/**'],
  },
  {
    files: ['projects/ui-kit/**/*.ts'],
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommended,
      ...tseslint.configs.stylistic,
      ...angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      // Enforce the "uk" selector prefix across the ui-kit library to avoid host collisions.
      '@angular-eslint/directive-selector': [
        'error',
        { type: 'attribute', prefix: 'uk', style: 'camelCase' },
      ],
      '@angular-eslint/component-selector': [
        'error',
        { type: 'element', prefix: 'uk', style: 'kebab-case' },
      ],
    },
  },
  {
    files: ['projects/demo/**/*.ts'],
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommended,
      ...tseslint.configs.stylistic,
      ...angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      // Keep demo app selectors distinct from ui-kit library selectors.
      '@angular-eslint/directive-selector': [
        'error',
        { type: 'attribute', prefix: 'demo', style: 'camelCase' },
      ],
      '@angular-eslint/component-selector': [
        'error',
        { type: 'element', prefix: 'demo', style: 'kebab-case' },
      ],
      // Enforce barrel-only cross-module imports (frontend-architecture boundary rule).
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@demo/modules/*/*'],
              message:
                'Import from the module public barrel (@demo/modules/<feature>) instead of internals.',
            },
          ],
        },
      ],
    },
  },
  {
    // Lint Angular HTML templates including accessibility checks.
    files: ['projects/**/*.html'],
    extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
    rules: {},
  },
  // Disable formatting rules that conflict with Prettier (always kept last).
  prettierConfig,
);
