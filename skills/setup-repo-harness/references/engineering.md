# Enforcement, feedback, and maintenance

During setup, distinguish what needs to be learned from what the project has decided to
enforce. Leave the project-specific rationale and exceptions with the rule and the validation
procedure in the testing guide. Apply the requested scope to any changes.

## Match evidence to the design question

Before implementation, check proposed boundaries against known contracts, existing behavior,
and representative scenarios. Explain what remains uncertain. If the answer depends on a
working result, give contributors a way to get that feedback during authorized work.

For example, a shared integration layer can raise several different questions.

| Question                                              | Useful evidence                                                            | What to do with the result                               |
| ----------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------- |
| Can two adapters share a completion model?            | Observe the caller when each adapter accepts, finishes, or fails a request | Refine the proposal in the module guide                  |
| Does the core respect the chosen dependency boundary? | Check imports against the allowed dependencies                             | Enforce the boundary once it applies                     |
| Does the interaction make pending work clear?         | Show the running flow to a user and observe how they interpret it          | Revisit the interaction and record remaining uncertainty |

Keep proposed checks distinct from runnable commands. A passing prototype can inform a
decision while production behavior remains unverified. Carry findings into the
[owning guide](architecture.md#refine-the-same-guide). Avoid freezing a tentative interface
into a repository-wide rule.

## Turn principles into useful checks

Trace each applicable requirement to a check, a review decision, or a known gap.
Consider domain dependencies, process boundaries, contracts, persistence, lifecycle, diagnostics,
and shared UI conventions. Start with the architecture and existing enforcement. Extend the
established checks before introducing a second enforcement system.

For each candidate rule, answer four questions.

1. What failure does the rule prevent, and can a check detect it reliably?
2. Which code or artifact owns the rule, and where does the check belong?
3. How should a contributor repair a failure or handle a legitimate exception?
4. What does a pass prove, and what still requires behavioral validation or judgment?

Choose enforcement that matches the invariant.

| Constraint                                                | Suitable check                                                    | Practical limit                                                  |
| --------------------------------------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------- |
| Process/domain import direction                           | Dependency rules or an import lint                                | Does not prove runtime capability isolation                      |
| External input shape and decision-critical fields         | Runtime readers and focused malformed-input tests                 | TypeScript types alone do not validate wire data                 |
| RPC operation registration and bridge alignment           | Typed registries and contract/bridge checks                       | Real process wiring may still need an integration check          |
| Ownership, stale replies, replay, and shutdown            | Deterministic behavioral tests around lifecycle/races             | Fake peers do not establish native child cleanup                 |
| Formatting, naming, module size                           | Existing formatter/linter or a narrow structural check            | Allow explicit exceptions for complexity signals like line count |
| Documentation links, index membership, status consistency | Local link/index checks                                           | A valid link does not establish factual freshness                |
| Required diagnostics and safe context                     | Tests at the handling boundary, plus static checks where reliable | Counting log calls does not prove diagnostic coverage            |

Keep rules scoped to the actual architecture. A layered dependency model should reflect the
project's domain and process boundaries. Do not impose an example layer sequence on every project.
Cross-cutting capabilities should have clear owners and narrow interfaces where the design needs
them. Keep durable rationale in the appropriate engineering guide.

When adding a checker, show that it rejects a representative violation and accepts a valid case.
In failure messages, name the violated boundary, identify the affected artifact, and point to
the intended repair. Integrate the check with the existing validation path within the authorized
scope. A local script that is never run should not be described as CI enforcement.

Some rules remain review criteria because reliable automation is unavailable. State that limit
and record consequential enforcement gaps in the existing debt tracker. Avoid making a
brittle text-matching check stand in for semantic correctness.

## Compare validation results

When practical, run relevant checks before editing and repeat them afterward with the same
scope and environment. Compare individual failures even when both runs fail.

- **Verified pre-existing issue** — The same failure occurred before the change under
  comparable conditions. Report any worsening separately.
- **Regression** — Evidence ties a new or worsened failure to the change.
- **Unknown cause** — A failure was observed, but the comparison is missing or inconclusive.
  Report the failure and what would clarify its cause.
- **Unverified** — A check was skipped, blocked, or incomplete. State why and what remains
  untested.

## Make behavior inspectable

Determine what evidence an agent can obtain for the affected behavior and what is missing. Use
existing tools and test seams first. For requested harness improvements, choose the smallest
capability that closes a demonstrated feedback gap.

| Area                        | Useful evidence or capability                                                                            |
| --------------------------- | -------------------------------------------------------------------------------------------------------- |
| Backend behavior            | Deterministic fixtures, controllable clocks/peers, lifecycle outcomes, and reproducible failure cases    |
| UI behavior                 | Component/browser checks for interaction and accessibility, DOM inspection or screenshots when available |
| Native application behavior | A real process/IPC/window check and a documented manual smoke procedure when agents cannot drive it      |
| Diagnostics                 | Safe structured logs with operation/runtime correlation and observable recovery outcomes                 |
| Performance                 | A repeatable measurement with a stated workload, environment, metric, and acceptance threshold           |
| Parallel workspaces         | Separate state, ports, homes, and artifacts when isolated execution is needed                            |

Compare the claimed guarantee with the evidence. For example, a fake transport test can establish
ordering and stale-instance rejection. It cannot establish that a macOS child and its descendants
exit correctly. Record remaining native checks clearly.

Keep diagnostic paths and test hooks appropriate to the product's trust boundaries. Capture
useful outcomes without exposing credentials, user content, or raw sensitive payloads. Follow the
repository's security and logging guidance.

Worktree isolation is useful when otherwise shared state would contaminate runs. Inspect actual
state/configuration ownership before prescribing it. Do not automatically install browser tools,
add observability services, launch restricted development commands, or alter production wiring
merely because those capabilities might help. If a requested improvement needs unavailable access
or an external system, explain the specific missing capability and continue independent work.

## Document testing practice

Use `docs/TESTING.md` or an existing equivalent when testing practice needs a dedicated home.
Inspect test discovery, configuration, representative tests and fixtures, scripts, hooks, and CI
before describing current guarantees. Use the project's own runners and restrictions.

Cover the decisions contributors need to make.

- Where tests belong, which environment runs them and the filename patterns that select them.
- Full and focused validation commands, their prerequisites and side effects, and which checks
  apply to application, documentation or other relevant changes.
- Repository-specific conventions for observable assertions, controlled asynchronous ordering,
  fixture isolation and cleanup, supported by representative existing tests.
- What static checks, mocks, component tests, browser/native fixtures and builds actually prove.
  Distinguish configured local checks from checks enforced by hooks or CI.
- Remaining human checks, with a reproducible procedure and observable outcomes, where automation
  cannot establish the affected behavior. Preserve the repository's command authorization rules.

Keep current practice distinct from proposed coverage improvements and dated run results. Reuse
existing checks and test seams. Use the
[documentation ownership guidance](documentation.md#choose-the-owner) to consolidate overlapping
testing advice and link the guide from the repository map.

## Improve the harness after demonstrated failures

Adapt the following questions to the project's workflows. Leave a short instruction in the
agent map for recurring mistakes and lasting corrections. Keep specific remedies near their
owners so a future contributor can investigate the cause before adding more instructions.

- Was the relevant fact absent, misplaced, duplicated, or obsolete?
- Did the repository map make the right document discoverable for this task?
- Could an existing check have detected the mistake earlier?
- Did a failure message explain how to repair it?
- Was there enough evidence to distinguish success, partial progress, and uncertainty?

Fix the code defect and the contributing harness gap within the authorized scope. An effective
correction may be a better pointer, a focused current explanation, an actionable lint message, or
a regression test. Add guidance only when it changes future decisions. Avoid growing AGENTS or
architecture with every observed failure. Record a larger unresolved improvement in the existing
debt tracker instead of silently expanding the task.

## Reconcile drift

Compare the owning guide and its parent summaries with applicable decisions, source,
configuration, and validation evidence. Work at the level of individual claims.
A single module may have a binding boundary, a working adapter, and a proposed second adapter.
For an audit, report findings and proposed repairs without modifying anything.

| Finding                                                                               | Response within scope                                                                                                       |
| ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| A claim about current behavior contradicts source, configuration, or observed results | Correct the claim and affected summaries, or mark the uncertainty if the evidence conflicts.                                |
| Implementation violates an applicable requirement or decision                         | Preserve the rule, describe the discrepancy, and identify the needed correction or decision.                                |
| A clearly planned component has no code yet                                           | Preserve its intent. Absence alone establishes neither drift nor debt.                                                      |
| Only part of a design works                                                           | Identify the supported cases, remaining intent, and evidence limits. Check diagrams and parent summaries for overstatement. |
| A result disproves an assumption                                                      | Revise the proposal and explain the finding. Retain the underlying goal and flag any affected decisions.                    |
| The authority of a statement is unclear                                               | Check its source and related decisions. Surface unresolved ambiguity before changing its meaning.                           |

Check duplicated claims, links, indexes, statuses, supersession pointers, commands, and versions using the
[documentation guidance](documentation.md). Remove obsolete advice after checking its purpose.
Record concrete unresolved defects or enforcement gaps in the existing debt tracker. When
findings change an existing assessment, reassess affected grades using the
[quality guidance](quality.md). Validate the changed artifacts and report remaining limitations.

For a requested recurring review, clarify the target, cadence, evidence, and permitted actions.
Scheduling automation requires explicit authorization.
