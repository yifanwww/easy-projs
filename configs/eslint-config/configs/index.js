import { defineConfig } from 'eslint/config';
import globals from 'globals';
import prettierConfig from './rules.prettier.js';
import reactConfig from './rules.react.js';
import reactHooksConfig from './rules.react-hooks.js';
import typescriptConfig from './rules.typescript.js';

export * from './naming.js';

export const recommended = {
  basic: defineConfig({
    name: 'easy-config-eslint/basic',
    extends: [typescriptConfig, prettierConfig],
  }),
  node: defineConfig({
    name: 'easy-config-eslint/node',
    extends: [typescriptConfig, prettierConfig],
    languageOptions: {
      globals: globals.node,
    },
  }),
  react: defineConfig({
    name: 'easy-config-eslint/react',
    extends: [typescriptConfig, reactConfig, reactHooksConfig, prettierConfig],
    languageOptions: {
      globals: globals.browser,
    },
  }),
};
