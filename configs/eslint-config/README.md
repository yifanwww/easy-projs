# @easy-config/eslint-config

ESLint configurations for easy-projs.

## Usage

This package ships [flat config](https://eslint.org/docs/latest/use/configure/configuration-files)
presets. Add the ones your project needs to its `eslint.config.js`:

```js
// eslint.config.js
import { recommended } from '@easy-config/eslint-config';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['**/*.cjs', '**/*.js', '**/*.mjs', 'coverage/', 'lib/']),
  recommended.node,
  recommended.vitest,
]);
```

## Presets

| Preset               | Contents                                                                    |
| -------------------- | --------------------------------------------------------------------------- |
| `recommended.basic`  | ESLint, TypeScript, and import rules, with Prettier conflicts disabled last |
| `recommended.node`   | `recommended.basic` plus the Node.js globals                                |
| `recommended.react`  | `recommended.basic` plus React and React Hooks rules, with browser globals  |
| `recommended.vitest` | Vitest rules                                                                |

Type-aware TypeScript rules get their type information from the parser's `projectService` option,
so `parserOptions.project` does not need to be configured.

## Naming conventions

`BASIC_NAMING` and `API_NAMING` export ready-made
[`@typescript-eslint/naming-convention`](https://typescript-eslint.io/rules/naming-convention)
options. `API_NAMING` also allows `snake_case` for non-static properties, which suits DTO classes:

```js
// eslint.config.js
import { API_NAMING, recommended } from '@easy-config/eslint-config';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  recommended.node,
  {
    files: ['**/*.dto.ts'],
    rules: {
      '@typescript-eslint/naming-convention': API_NAMING,
    },
  },
]);
```
