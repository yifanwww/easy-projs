import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    projects: ['packages/*/vitest.config.ts', 'projects/webapp/vite.config.ts'],
    coverage: {
      include: ['packages/*/src/**/*.{ts,tsx}', 'projects/webapp/src/**/*.{ts,tsx}'],
      exclude: ['**/__mocks__/**', '**/__tests__/**', '**/*.{spec,test}.{ts,tsx}', '**/*.d.ts', '**/test.setup.ts'],
    },
  },
});
