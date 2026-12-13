# @easy-config/global-types

Global type declarations for easy-projs.

## Usage

Add references to the declaration files of this package in your global type declaration file.

For example:

```ts
// global.d.ts

/// <reference types="@easy-config/global-types/types/assets.d.ts" />
/// <reference types="@easy-config/global-types/types/env.d.ts" />
```

- `types/assets.d.ts` declares modules for static assets such as `*.png`, `*.svg`, and
  `*.module.css`
- `types/env.d.ts` declares `process.env` with its `NODE_ENV` values
