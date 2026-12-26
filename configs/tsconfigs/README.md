# @easy-config/tsconfigs

Shared TypeScript configurations for easy-projs.

## Usage

Extend a preset in your project's `tsconfig.json`. This example type-checks a React library
that uses `nodenext` module resolution.

```json
{
  "extends": "@easy-config/tsconfigs/tsconfig.react.json",
  "compilerOptions": {
    "rootDir": "src"
  },
  "include": ["src/**/*"]
}
```

## Presets

Type-checking presets set `noEmit` to `true`. Declaration presets emit only `.d.ts` files.

| Project               | Type checking                 | Declarations                        |
| --------------------- | ----------------------------- | ----------------------------------- |
| Browser library       | `tsconfig.browser.json`       | `tsconfig.browser.types.json`       |
| Node.js library       | `tsconfig.node.json`          | `tsconfig.node.types.json`          |
| React with `nodenext` | `tsconfig.react.json`         | `tsconfig.react.types.json`         |
| React with `bundler`  | `tsconfig.react-bundler.json` | `tsconfig.react-bundler.types.json` |

For React projects, choose `nodenext` if Node.js resolves your imports. Choose `bundler` if
a tool like Vite resolves them, including relative imports without file extensions.

To build JavaScript with `tsc`, extend the corresponding `*.base.json` preset, such as
`@easy-config/tsconfigs/tsconfig.react.base.json`, and set `rootDir` and `outDir` in your build config.

For scripts that Node.js runs directly with type stripping, use `tsconfig.node-native.json`.
It checks for erasable TypeScript syntax and sets `noEmit` to `true`.

## Vite and Vitest

Use a separate `tsconfig.vite.json` for Vite or Vitest configuration files so they can use
`bundler` module resolution independently of your source code.

```json
{
  "extends": "@easy-config/tsconfigs/tsconfig.vite.json",
  "include": ["vite.config.ts", "vitest.config.ts"]
}
```

The preset enables `composite`, so you can add `"references": [{ "path": "./tsconfig.vite.json" }]`
to your project's `tsconfig.json`.
