# @easy-lib/hooks

Some useful React hooks.

Consider open-source React hooks library first:

- [`react-use`](https://github.com/streamich/react-use).
- [`use-callback-ref`](https://github.com/theKashey/use-callback-ref)

## Usage

It's very easy to use these custom React hooks.

Here is an example about how to use hook `useIsHovered`.

```tsx
import { useRef } from 'react';
import type { ReactNode } from 'react';
import { useIsHovered } from '@easy-lib/hooks';

export function Component(): ReactNode {
  const ref = useRef<HTMLDivElement>(null);

  const isHovered = useIsHovered(ref);

  return <div className={isHovered ? 'sub-component-hover' : 'sub-component'} ref={ref} />;
}
```

### Build this package

Execute `pnpm run build` to build this package.

### Run tests

- Execute `pnpm run test` to run the tests once.
- Execute `pnpm run test --coverage` to run the tests with coverage.
