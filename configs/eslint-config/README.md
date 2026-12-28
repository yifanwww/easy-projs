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
]);
```

## Presets

| Preset              | Contents                                                                   |
| ------------------- | -------------------------------------------------------------------------- |
| `recommended.basic` | The `typescript-eslint` recommended rules plus workspace-specific rules    |
| `recommended.node`  | `recommended.basic` plus Node.js globals                                   |
| `recommended.react` | `recommended.basic` plus React and React Hooks rules, with browser globals |

Type-aware TypeScript rules get their type information from the parser's `projectService` option,
so `parserOptions.project` does not need to be configured.
