# Keep architecture guides useful as the system evolves

Give each subject a stable home where contributors can find the reasoning behind its design,
what they must preserve, and what they can still explore. Teach this practice in the project's
own [documentation conventions](documentation.md#preserve-the-documentation-conventions).
Use local examples and paths. The examples below illustrate choices a project might make.

## Choose the scope

Put a decision where a contributor responsible for its consequences would look. Start with a
section in the nearest suitable guide. Split it out when it has enough independent reasoning,
interactions, or failure modes to make the parent hard to use. A subject can merit its own
guide before it has any source files.

| Scope               | What belongs here                                                                                         | Example home                                                          |
| ------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| System              | Purpose, external constraints, major responsibilities, and boundaries shared across modules               | `ARCHITECTURE.md`                                                     |
| Subsystem or module | How it fulfills its responsibility, local decisions, contracts with its neighbors, and internal structure | `docs/integration/README.md`                                          |
| Component           | Its responsibilities, state, lifecycle, and trade-offs within the module                                  | A section in the integration guide or `docs/integration/adapter-a.md` |
| Mechanism           | A focused explanation of a policy, algorithm, or interaction that needs its own treatment                 | `docs/integration/adapter-a/retries.md`                               |

Apply the same rule at any depth. A component with several guides can use a local `README.md`
as its overview. Follow existing package or domain conventions. Avoid mirroring every source
directory or creating empty levels. If several modules depend on a decision, let their common
parent or the relevant engineering guide own the shared rule. Keep local consequences close
to each module.

Link from the agent entry point to the overview. Each parent explains why a child matters,
how it connects, and when to read its guide. Mark planned relationships in that summary.
When a section becomes a guide, move the detail, leave a summary and link, and repair incoming
links. Update higher levels when their responsibilities, guarantees, or navigation change.

## Write what is known

Start with the problem and the constraints that shape the solution. Explain why a boundary
matters and what a future change must preserve. Use ordinary prose or headings to distinguish
claims with different authority, even inside a single paragraph or diagram.

- **Intent** describes the outcome or property the design should achieve. Keep the reason
  visible so contributors can evaluate a different approach.
- **Requirements and constraints** identify obligations and limits. Ground them in the
  user's instructions, contracts, or project policy. Identify assumptions about external
  systems when the relevant contract is unknown.
- **Decisions** describe choices the project has made and their rationale. A chosen boundary
  can be binding before any code implements it. Existing code alone rarely explains why a
  choice was made.
- **Proposals and open questions** identify what can change. When an answer depends on seeing
  a result, describe the observation that would help decide it.
- **Current behavior** describes what exists, with evidence and limitations. State which
  scenarios work when implementation is partial.

Select the distinctions that matter for the subject. A few sentences can suffice. Avoid
mandatory sections, document-wide status transitions, or a complete interface design as a
prerequisite for exploration. Where a project already has an approval process, respect it.

## Refine the same guide

When work is authorized, let a representative scenario expose the uncertain part of a design.
Use a caller example, a focused test, a working interaction, or user feedback as appropriate.
For a documentation-only task, describe the unresolved question and the evidence needed.

Use the findings to revise the affected claims in place. Resolve questions that now have
answers, explain consequential trade-offs, and replace discarded proposals with the current
understanding. Retain a rejected alternative when its rationale prevents a likely mistake.
If a finding challenges a requirement or established decision, make the conflict visible
and follow the project's decision process. See [Reconcile drift](engineering.md#reconcile-drift).

Keep a useful guide discoverable after delivery. Move lasting findings from temporary plans
or experiments into the owning guide. Use existing decision records or version history for
the chronology. Avoid a new permanent guide for each change to the same subject.

## Example — a new integration system

Suppose the project requires a module per external system and a shared integration layer.
The overview can already explain the chosen boundary.

> The core must be able to request a refresh without knowing which external protocol is in
> use. We will isolate A and B in separate adapters behind a shared integration layer. This
> keeps protocol changes local to the affected adapter.

The integration guide can then address a narrower uncertainty.

> We are considering one completion model for both adapters. Can callers tell when a refresh
> is finished if one system only acknowledges receipt? Compare what the caller observes
> for a completed refresh and a request that finishes later.

Suppose early testing verifies that A finishes immediately and B returns a job identifier.
The team chooses to expose pending work but has implemented only A. Revise the guide.

> A refresh through A now reports completion. In the B trial, a job identifier confirmed
> receipt only. We decided to distinguish pending work from completion so callers will not
> display stale data as refreshed. B support is still planned. How to detect completion
> after a restart remains open.

The parent still owns the shared boundary. Its summary can now say that A works and B is
planned. The trial establishes a limitation of the proposed model without establishing
production support for B.

## Example — adding synchronization to an existing system

Suppose the current storage guide describes local saves. Keep that flow accurate and add a
link to the proposed synchronization module where it would interact with storage. If the
module crosses system boundaries, also describe that relationship in the system overview.

In `docs/synchronization/README.md`, explain that users must be able to save offline and that
existing files must remain readable. The team proposes persisting pending changes separately.
One open question is what happens if the process exits after a save but before delivery.

A section on retries can capture a component-level constraint immediately. A lost reply leaves
the delivery outcome uncertain, so retrying must avoid duplicating the remote effect. Whether
the remote system supports deduplication is still unknown. If retry handling later needs a
detailed recovery protocol, move that section into `docs/synchronization/retries.md` and link
it from the module guide. Keep the overview focused on the save and delivery boundary.
