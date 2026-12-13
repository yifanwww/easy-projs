# @easy-config/tsconfigs

Typescript configurations for easy-projs.

## Usage

Your typescript configurations can be extended from this package.

Then you need to specify the following options if need

- `compilerOptions`
  - `baseUrl` (if you have path aliases setup)
  - `outDir`
  - `rootDir`
- `include`
- `exclude`

For example:

```json
{
  "extends": "@easy-config/tsconfigs/tsconfig.react.json",
  "compilerOptions": {
    "rootDir": "..."
  },
  "include": [],
  "exclude": []
}
```

## Available configurations

Configurations for type checking only, which set `noEmit`:

| Configuration                 | Target                                  |
| ----------------------------- | --------------------------------------- |
| `tsconfig.browser.json`       | Browser libraries                       |
| `tsconfig.node.json`          | Node.js libraries                       |
| `tsconfig.node-native.json`   | Node.js type stripping, nothing emitted |
| `tsconfig.react.json`         | React libraries using `nodenext`        |
| `tsconfig.react-bundler.json` | React projects built by a bundler       |
| `tsconfig.vite.json`          | Vite configuration files                |

Configurations for declaration builds, which emit `.d.ts` files only:

| Configuration                       | Target             |
| ----------------------------------- | ------------------ |
| `tsconfig.browser.types.json`       | Browser libraries  |
| `tsconfig.node.types.json`          | Node.js libraries  |
| `tsconfig.react.types.json`         | React libraries    |
| `tsconfig.react-bundler.types.json` | React applications |

Every family also exposes a `*.base.json` file with its shared options; library builds extend those
directly, for example `@easy-config/tsconfigs/tsconfig.react.base.json`.
