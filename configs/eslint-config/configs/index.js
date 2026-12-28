import { defineConfig } from 'eslint/config';
import globals from 'globals';
import reactConfig from './rules.react.js';
import reactHooksConfig from './rules.react-hooks.js';
import typescriptConfig from './rules.typescript.js';

export const recommended = {
  basic: defineConfig({
    name: 'easy-config-eslint/basic',
    extends: [typescriptConfig],
  }),
  node: defineConfig({
    name: 'easy-config-eslint/node',
    extends: [typescriptConfig],
    languageOptions: {
      globals: globals.node,
    },
  }),
  react: defineConfig({
    name: 'easy-config-eslint/react',
    extends: [typescriptConfig, reactConfig, reactHooksConfig],
    languageOptions: {
      globals: globals.browser,
    },
  }),
};
