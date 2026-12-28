# easy-projs

A personal monorepo that collects reusable code patterns, shared configurations, and utility
libraries to make starting and maintaining projects easier.

## Repository Structure

The workspace is managed with [pnpm workspaces](https://pnpm.io/workspaces) and is organized into
six top-level sections:

```
configs/    — Shared tooling configurations (ESLint, TypeScript, Stylelint)
packages/   — Reusable libraries under the @easy-lib scope
projects/   — Standalone applications and internal tooling
scripts/    — Repository checks
skills/     — Reusable agent skill workflows
templates/  — Reference configuration files for servers and workstations
```

## Configs (`@easy-config/*`)

| Package                                                     | Description                                                                    |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------ |
| [`@easy-config/eslint-config`](configs/eslint-config)       | Shared ESLint rule presets for TypeScript and React                            |
| [`@easy-config/global-types`](configs/global-types)         | Global TypeScript type declarations (e.g. asset module types)                  |
| [`@easy-config/stylelint-config`](configs/stylelint-config) | Shared Stylelint rules for CSS                                                 |
| [`@easy-config/tsconfigs`](configs/tsconfigs)               | TypeScript `tsconfig` base files for browser, Node.js, React, and Vite targets |

## Packages (`@easy-lib/*`)

### Core

| Package                                             | Description                                                  |
| --------------------------------------------------- | ------------------------------------------------------------ |
| [`@easy-lib/types`](packages/types)                 | Shared TypeScript type definitions used across the workspace |
| [`@easy-lib/utils`](packages/utils)                 | General-purpose JavaScript/TypeScript utilities              |
| [`@easy-lib/utils-browser`](packages/utils-browser) | Browser-specific utility functions                           |
| [`@easy-lib/utils-server`](packages/utils-server)   | Server-side utility functions                                |
| [`@easy-lib/utils-test`](packages/utils-test)       | Testing utilities for environment mocking                    |

### React

| Package                                 | Description                                                       |
| --------------------------------------- | ----------------------------------------------------------------- |
| [`@easy-lib/hooks`](packages/hooks)     | Useful custom React hooks (e.g. `useIsHovered`)                   |
| [`@easy-lib/rc`](packages/rc)           | Base React component library                                      |
| [`@easy-lib/rc-antd`](packages/rc-antd) | React components built on top of [Ant Design](https://ant.design) |

### Framework Helpers

| Package                                                                 | Description                                                                          |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| [`@easy-lib/fetcher`](packages/fetcher)                                 | HTTP client / fetcher abstraction                                                    |
| [`@easy-lib/helpers-antd`](packages/helpers-antd)                       | Helper utilities for Ant Design                                                      |
| [`@easy-lib/helpers-class-validator`](packages/helpers-class-validator) | Helper utilities for [class-validator](https://github.com/typestack/class-validator) |
| [`@easy-lib/helpers-nestjs`](packages/helpers-nestjs)                   | Helper utilities for [NestJS](https://nestjs.com)                                    |
| [`@easy-lib/helpers-typeorm`](packages/helpers-typeorm)                 | Helper utilities for [TypeORM](https://typeorm.io)                                   |

## Projects

| Project                                 | Description                                                 |
| --------------------------------------- | ----------------------------------------------------------- |
| [`misc-scripts`](projects/misc-scripts) | Miscellaneous maintenance scripts                           |
| [`webapp`](projects/webapp)             | Main web application built with React, Ant Design, and Vite |

## Templates

The `templates/` folder holds reference configuration files that are copied onto fresh machines:

- `templates/server/ubuntu/` — nginx site and stream configs, MySQL settings, and a systemd service
  unit
- `templates/software/` — developer tooling configs for Git, oh-my-posh, PowerShell, Python
  (flake8), SSH, VS Code, and Windows Terminal

## Agent Skills

The `skills/` folder contains reusable agent skill workflows — slash commands that can be invoked
by any AI agent tool supporting custom skills.

| Skill                                                                 | Description                                                 |
| --------------------------------------------------------------------- | ----------------------------------------------------------- |
| [`/setup-repo-harness`](skills/setup-repo-harness/SKILL.md)           | Set up a harness that agents can maintain without the skill |
| [`/draft-reference`](skills/draft-reference/SKILL.md)                 | Write reference docs describing external resources as-is    |
| [`/github-issue`](skills/github-issue/SKILL.md)                       | Create and manage GitHub issues with the `gh` CLI           |
| [`/github-pr`](skills/github-pr/SKILL.md)                             | Create and manage GitHub pull requests with the `gh` CLI    |
| [`/git-conventional-commit`](skills/git-conventional-commit/SKILL.md) | Write subject-only Conventional Commit messages             |
| [`/mysql-database-design`](skills/mysql-database-design/SKILL.md)     | Write and maintain MySQL schemas, migrations, and queries   |

## Development

Requires Node.js ≥ 26 and [pnpm](https://pnpm.io).

```sh
pnpm install                       # Install dependencies
pnpm run build                     # Build all packages
pnpm run build-libs                # Build only library packages
pnpm run check                     # Run repository checks (currently only check:docs)
pnpm run check:docs                # Check Markdown and the workspace and skill indexes
pnpm run test                      # Run all tests
pnpm run test --project <package>  # Run tests for one Vitest project by package name, e.g. @easy-lib/utils
pnpm run lint                      # Run all linters
pnpm run lint-fix                  # Auto-fix lint issues
pnpm run typecheck                 # Type-check the root Vitest config and all workspace packages
pnpm run typecheck:root            # Type-check only the root Vitest config
pnpm run typecheck:packages        # Type-check only workspace packages
pnpm run format                    # Format all files
pnpm run clean                     # Remove build outputs, coverage, and Vite/Vitest caches and temp files
pnpm run clean:root                # Remove coverage and Vite/Vitest caches and temp files at the repo root
pnpm run clean:packages            # Run each workspace package's clean script where defined
```

## License

[MIT](LICENSE)
