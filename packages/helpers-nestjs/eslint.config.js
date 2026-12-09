import { API_NAMING, recommended } from '@easy-config/eslint-config';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['**/*.cjs', '**/*.js', '**/*.mjs', 'coverage/', 'lib/']),
  recommended.node,
  recommended.vitest,
  {
    files: ['**/*.dto.ts'],
    rules: {
      // https://typescript-eslint.io/rules/naming-convention
      '@typescript-eslint/naming-convention': API_NAMING,
    },
  },
]);
