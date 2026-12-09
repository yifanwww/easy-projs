import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.{spec,test}.{ts,tsx}'],
    environment: 'jsdom',

    setupFiles: ['./src/test.setup.ts'],

    coverage: {
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/__mocks__/**/*.{ts,tsx}',
        'src/**/__tests__/**/*.{ts,tsx}',
        'src/**/*.{spec,test}.{ts,tsx}',
        'src/**/*.d.ts',
        'src/test.setup.ts',
      ],
    },

    // https://vitest.dev/config/mockreset.html
    mockReset: true,
    // https://vitest.dev/config/restoremocks.html
    restoreMocks: true,
  },
});
