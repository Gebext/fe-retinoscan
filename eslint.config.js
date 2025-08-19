import prettierConfig from 'eslint-config-prettier';
import prettierPlugin from 'eslint-plugin-prettier/recommended';
import sonarjs from 'eslint-plugin-sonarjs';
import unicorn from 'eslint-plugin-unicorn';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: ['dist', 'node_modules', '.DS_Store']
  },
  sonarjs.configs.recommended,
  unicorn.configs.recommended,
  {
    files: ['**/*.ts', '**/*.tsx'],
    extends: [...tseslint.configs.recommended, ...tseslint.configs.stylistic],
    languageOptions: {
      parserOptions: {
        project: true,
        tsconfigRootDir: import.meta.dirname
      }
    },
    rules: {
      // Typescript relax
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-empty-function': 'off',
      '@typescript-eslint/ban-ts-comment': 'off',
      '@typescript-eslint/require-await': 'off',

      // Unicorn relax
      'unicorn/no-null': 'off',
      'unicorn/prevent-abbreviations': 'off',

      // 🔧 SonarJS relax
      'sonarjs/no-nested-conditional': 'off',
      'sonarjs/pseudo-random': 'off',
      'sonarjs/no-duplicate-string': 'warn', // biar cuma warning
      'sonarjs/prefer-read-only-props': 'off',
      'sonarjs/no-unused-vars': 'off',
      'sonarjs/no-dead-store': 'off',
      'sonarjs/no-redundant-assignments': 'off',
      'sonarjs/deprecation': 'warn',

      // Prettier
      'prettier/prettier': 'warn'
    }
  },
  {
    // biar config files nggak kena typed linting
    files: ['*.config.{js,ts}', 'vite.config.ts'],
    languageOptions: {
      parserOptions: {
        project: false
      }
    }
  },
  prettierConfig,
  prettierPlugin
);
