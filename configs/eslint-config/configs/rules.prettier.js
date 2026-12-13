import { defineConfig } from 'eslint/config';
import configPrettier from 'eslint-config-prettier';
import configPrettierOverrides from 'eslint-config-prettier/prettier';

export default defineConfig([
  {
    name: 'easy-config-eslint/rules-prettier',
    extends: [configPrettier, configPrettierOverrides],
  },
]);
