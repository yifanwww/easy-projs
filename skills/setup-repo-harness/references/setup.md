# Set up the repository map

## Inspect before writing

Start with the user's goals, known constraints, and decisions. Read applicable agent instructions,
local skills, the README, existing guides, and any supplied contracts or design notes. Determine
which parts of the system exist and which are still being designed. This can vary within a
single repository.

- **Before code exists**, use a concrete scenario to identify the intended responsibilities,
  external constraints, and unresolved choices. Write down what a contributor can use now.
  A repository with only a goal and a few boundaries can start with a short map and an
  architecture section. List only commands, source paths, and checks that already exist.
- **For an existing system**, inspect manifests, runtime entry points, configuration, data
  stores, deployment, checks, hooks, and CI where present. Trace a representative change
  through the affected components to a test or other observable outcome. In a monorepo,
  sample areas with different commands or constraints.
- **For an addition to an existing system**, trace the current flow to the point where the
  addition would connect. Identify the contracts it must preserve. Give the new design a
  home in the [architecture hierarchy](architecture.md#choose-the-scope) and mark the
  proposed connection in the parent guide. Keep the current flow accurate.

Check overlapping instructions for conflicts. Preserve useful local skills and link to the
owner of each practice. Keep project-specific commands, constraints, and exceptions in the
repository so an external skill is never the only place to find them.

Use [Engineering](engineering.md) to assess the available feedback and
[Documentation](documentation.md) to decide where each fact belongs.

## Select the documentation set

Use the paths below for new guides unless the project has an established equivalent.
Select every area that has substantial guidance to own. A full-stack project may need both
backend and frontend guides. Keep the area guides and shared documents together in `docs/`
with `AGENTS.md`, `README.md`, and `ARCHITECTURE.md` at the root.

Organize [living architecture guides](architecture.md) by subject. An existing guide can
hold both the current implementation and the intent for its evolution. Preserve existing
specifications, decision records, design proposals, and execution plans. Link to them where
they own a requirement or explain a decision. Keep separate change workflows optional.
Reserve `docs/DESIGN.md` for UI and interaction conventions.

| Project area                  | Default guides                                                             | Appropriate content                                                                                                                   |
| ----------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Backend services and workers  | `docs/BACKEND.md`                                                          | Service boundaries, request/job handling, contract validation, data access, transactions/migrations, errors, retries, and idempotency |
| Client applications with a UI | `docs/FRONTEND.md` and `docs/DESIGN.md` for visual/interaction conventions | UI composition, state and data loading, runtime bridges, accessibility, and visual/interaction rules                                  |
| Libraries and SDKs            | `docs/LIBRARY.md`                                                          | Public API boundaries, compatibility/versioning, supported runtimes, extension points, and library testing conventions                |
| CLIs and developer tools      | `docs/CLI.md`                                                              | Command structure, configuration, input/output, exit/error behavior, and automation conventions                                       |
| Data processing               | `docs/DATA.md`                                                             | Repository-owned datasets, pipeline stages, schema changes, reproducibility, validation, and recovery                                 |
| Infrastructure and operations | `docs/OPERATIONS.md`                                                       | Environment ownership, provisioning, deployment, rollback, operational checks, and incident recovery                                  |

Create additional area or subsystem guides when distinct responsibilities need their own home.
Extend these examples to the project's actual areas. Keep a small project's related content
together when an existing guide provides a coherent home.

For a monorepo, keep shared rules in the root map and link to package/service guidance where
conventions differ. Keep validation commands and source paths scoped to their actual owner.

## Shared repository map and project knowledge

Combine the applicable shared documents below with the selected area guides. Create a dedicated
document when it has useful project-specific content to own. Keep the set proportional to the
project's needs.

| Destination                         | Purpose                                                                                       |
| ----------------------------------- | --------------------------------------------------------------------------------------------- |
| `AGENTS.md`                         | Brief project orientation, operating rules, commands, and action-oriented pointers to docs    |
| `README.md`                         | Product introduction, getting started, development, and delivery instructions                 |
| `ARCHITECTURE.md`                   | System intent, major boundaries and relationships, current structure, links to deeper guides  |
| `docs/GOAL.md`                      | Product direction, scope, non-goals, and success criteria when these need a dedicated home    |
| `docs/PRODUCT_SENSE.md`             | User model and product decision principles when distinct from the goal                        |
| `docs/DOCUMENTATION_CONVENTIONS.md` | Repository-specific document ownership, writing, links, diagrams, and maintenance conventions |
| `docs/RELIABILITY.md`               | Reliability guarantees, recovery expectations, and acknowledged limits                        |
| `docs/TESTING.md`                   | Test placement, conventions, validation commands, prerequisites, and evidence limits          |
| `docs/SECURITY.md`                  | Trust boundaries, capabilities, threats, controls, and limits                                 |
| `docs/LOGGING.md`                   | Diagnostic ownership, delivery, and safe context, when a dedicated guide helps                |
| `docs/QUALITY_SCORE.md`             | Current domain/layer quality grades, rationale, and priority improvements                     |
| `docs/TECH_DEBT.md`                 | Concrete unresolved gaps, their impact, and actionable follow-up                              |
| `docs/<subsystem>/README.md`        | Subsystem responsibilities, design rationale, current behavior, and links to component guides |

Use a [scorecard](quality.md) when comparing areas helps prioritize improvements. Reassess
affected grades when the evidence changes. Use a debt tracker for gaps that need follow-up
across tasks. Update or close entries as the work progresses. Reuse existing assessments and
issue trackers to avoid duplicate records.

Use the [testing guidance](engineering.md#document-testing-practice) for `TESTING.md` or its existing
equivalent. A small project's coherent development guide can own the same content.

Keep AGENTS concise enough to orient a new contributor. Commands and component indexes should
have a clear owner. Link to detailed lists when the map becomes unwieldy.

### AGENTS defaults for a new repository

Use a short introduction, essential operating principles, and a key-doc table. Add a command
table and source map as the project acquires them. Suggested headings are **What This Project Is**,
**Key Operating Principles**, **Development Commands**, **Repository Layout**, and **Key Documents**.
Include the maintenance principles with the other operating rules. Aim for roughly 100 lines
when useful and move substantial procedures into linked guides.

Use **File** and **When to Read** columns for doc pointers. Link the actual file in the first
column and describe the task that calls for reading it in the second.

| Destination                  | Example reading trigger                                                           |
| ---------------------------- | --------------------------------------------------------------------------------- |
| Architecture                 | Designing a module, finding component guides, or changing ownership or boundaries |
| Product goals and principles | Understanding product direction or evaluating user-facing changes                 |
| Documentation conventions    | Writing, moving, or correcting project docs                                       |
| Reliability and security     | Changing lifecycle, recovery, persistence, authentication, or capabilities        |
| Backend guidance             | Changing service contracts, request/job handling, data access, or migrations      |
| Frontend and visual guidance | Changing UI state, accessibility, components, or presentation                     |
| Logging                      | Changing diagnostics, failures, or recovery                                       |
| Testing                      | Adding tests, choosing validation commands, or assessing what checks prove        |
| Quality scorecard            | Assessing quality or identifying priority improvements                            |
| Debt tracker                 | Recording or following up on concrete unresolved work                             |

Include pointers for the documents that exist. Do not invent content or requirements merely to
populate a standard table.

Describe actual command behavior and preserve established authorization restrictions. Finite,
non-interactive validation commands are usually suitable for agents. Determine restrictions
from the command's effects and the repository's rules.
Do not run development servers, installers, packaging, deployment, or destructive commands as a
side effect of setting up documentation.

Limit the commands table to the project's own scripts, wrappers, task-runner aliases, and
documented workflows. Omit generic ecosystem commands. Keep prerequisites such as dependency
installation in the getting-started documentation.

For new command guidance, use **Command**, **Purpose**, and **Agent access** columns. Use exactly
one of these three values for **Agent access**.

- `Safe` means an agent may run the command without human approval.
- `External write` means an agent needs prior human approval to change an external system,
  for example by publishing a package to a registry.
- `Human only` means only a human may run the command.

Inspect script bodies and side effects, including package hooks. Distinguish ordinary finite
validation from long-running or interactive sessions, destructive cleanup, native packaging,
and external writes. Inspect or clarify unresolved consequential effects before running the
command.
