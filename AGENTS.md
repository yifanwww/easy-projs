# AGENTS.md

## What This Project Is

A personal monorepo of reusable code patterns, shared configurations, and utility libraries.
Managed with pnpm workspaces. TypeScript throughout.

## Key Operating Principles

- **Avoid large modules.** When a non-test file exceeds roughly 1,000 lines of code, add new
  functionality in a new file rather than extending it, unless a strong documented reason says
  otherwise.
- **Enforce mechanically where possible.** Prefer tests over documentation-only rules.
- **Prefer `interface` over `type`** for object shapes and contracts
  - Data structure interfaces: no prefix — `User`, `Config`
  - Class contract interfaces: prefix with `I` — `ILogger`, `IRepository`

## Development Commands

Prerequisites and dependency installation are covered in [README: Development](README.md#development).

Agents may run `Safe` commands without approval. `External write` commands change an external
system and require prior human approval. Only humans may run `Human only` commands.

| Command                                       | Purpose                                                                         | Agent access |
| --------------------------------------------- | ------------------------------------------------------------------------------- | ------------ |
| `pnpm run build`                              | Build every package: libraries emit `lib/`, the webapp emits `dist/`            | Safe         |
| `pnpm run build-libs`                         | Build only `@easy-lib/*`, which the lint and test CI jobs need first            | Safe         |
| `pnpm run check`                              | Run repository checks (currently only `check:docs`)                             | Safe         |
| `pnpm run check:docs`                         | Check Markdown links, headings, pnpm examples, and README indexes               | Safe         |
| `pnpm run typecheck`                          | Type-check the root Vitest config and all packages without writing files        | Safe         |
| `pnpm run typecheck:root`                     | Type-check only the root Vitest config without writing files                    | Safe         |
| `pnpm run typecheck:packages`                 | Type-check only workspace packages without writing files                        | Safe         |
| `pnpm run lint`                               | Run ESLint across the workspace, plus Stylelint for the webapp's CSS            | Safe         |
| `pnpm run lint-fix`                           | Apply ESLint and Stylelint autofixes                                            | Safe         |
| `pnpm run format`                             | Format all files with Prettier                                                  | Safe         |
| `pnpm run test`                               | Run every Vitest suite once                                                     | Safe         |
| `pnpm run test --project <package>`           | Run tests for one Vitest project by package name, e.g. `@easy-lib/utils`        | Safe         |
| `pnpm run clean`                              | Remove build outputs, coverage, and Vite/Vitest caches and temp files           | Safe         |
| `pnpm run clean:root`                         | Remove coverage and Vite/Vitest caches and temp files at the repo root          | Safe         |
| `pnpm run clean:packages`                     | Run each workspace package's clean script where defined                         | Safe         |
| `pnpm --filter <package> run dev`             | Long-running: watch-build a library where defined, or run the webapp dev server | Human only   |
| `pnpm --filter @easy-proj/webapp run preview` | Serve the built webapp from `dist/`; long-running                               | Human only   |

## Repository Layout

```
configs/              Shared tooling configs (@easy-config/*)
  eslint-config/        ESLint rule presets for TS and React
  global-types/         Global TypeScript type declarations
  stylelint-config/     Stylelint rules for CSS
  tsconfigs/            tsconfig base files for browser, Node, React, Vite
packages/             Reusable libraries (@easy-lib/*)
  types/                Shared TypeScript type definitions
  utils/                General-purpose JS/TS utilities
  utils-browser/        Browser-specific utilities
  utils-server/         Server-side utilities
  utils-test/           Testing utilities (environment mocking)
  hooks/                Custom React hooks
  rc/                   Base React component library
  rc-antd/              React components built on Ant Design
  fetcher/              Fetch abstraction layer
  helpers-antd/         Ant Design helpers
  helpers-class-validator/  class-validator helpers
  helpers-nestjs/       NestJS helpers
  helpers-typeorm/      TypeORM helpers
projects/             Standalone applications and scripts
  webapp/               Web application
  misc-scripts/         Miscellaneous scripts
scripts/              Repository checks
skills/               Agent skill definitions
templates/            Project templates (server, software)
```

## Practical Notes

- Commit conventions: [`git-conventional-commit`](skills/git-conventional-commit/SKILL.md)
