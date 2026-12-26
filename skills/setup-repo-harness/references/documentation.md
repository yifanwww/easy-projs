# Establish documentation conventions

## Preserve the documentation conventions

Where the documentation spans several areas, use `docs/DOCUMENTATION_CONVENTIONS.md` or
the existing equivalent to explain how to extend it. For a small project a short section in
a contributor guide can do the same job. Link to it from the agent map when useful.

- Use real files to show where a contributor should update an existing topic and when to
  start a new guide. Preserve local naming, heading, and linking conventions. Where absent,
  use the [default layout](setup.md#select-the-documentation-set) and relative Markdown links.
- Show how to follow one path from the agent map through the system overview to a local
  topic. Explain [when to split a section into a guide](architecture.md#choose-the-scope)
  and where to link it. Add a **File** and **When to Read** entry for a new starting point.
  Link only to guides that exist.
- Teach contributors how to [refine a design](architecture.md#refine-the-same-guide) as
  evidence arrives. Use a local example to show how to introduce an unbuilt component,
  distinguish its intent from existing behavior, and update its guide after partial delivery.
- Record applicable writing, diagram, evidence, and maintenance conventions below in the
  project's own terms. Include how to check links and examples after a move. Omit the
  catalog of unused document types and any instructions specific to running setup.

## Choose the owner

| Document                  | Question it answers                                    | Appropriate content                                                                       |
| ------------------------- | ------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| README                    | What is this and how do I use or develop it?           | Introduction, setup, commands, delivery pointers                                          |
| AGENTS                    | Where should a contributor look and what rules apply?  | Repository map, essential constraints, action-oriented doc pointers                       |
| System architecture       | Why is the system organized this way?                  | External constraints, shared decisions, major relationships, links to local guides        |
| Module or component guide | What must this part achieve and how does it work?      | Local intent, decisions, open questions, current flows, invariants, and entry points      |
| Engineering guide         | What conventions and guarantees must changes preserve? | Applicable rules, rationale, enforcement, practical limits                                |
| Testing guide             | How do I test a change, and what do the checks prove?  | Test environments and placement, conventions, commands, prerequisites and evidence limits |
| Quality scorecard         | Where does quality stand and what needs attention?     | Grading rubric, current domain/layer grades, concise rationale, priority improvements     |
| Debt tracker              | What unresolved work needs follow-up?                  | Concrete gaps, impact, and actionable follow-up                                           |

Update the owner of a fact in place. Other docs should summarize only what helps their reader and
link to the owner for details. When authorized to repair misplaced content, move it to the owner
and fix incoming references.

Create a guide only when existing documents cannot cover the subject coherently.

A testing guide such as `docs/TESTING.md` owns current testing practice. Follow the
[testing guidance](engineering.md#document-testing-practice) when writing or reviewing it. Keep
reliability requirements in their engineering owner, quality grades in the scorecard, unresolved
coverage work in the debt tracker and past run results in validation records. Link from AGENTS and
related guides, replacing duplicated testing detail within the authorized scope.

## Explain structure and behavior

Follow the [architecture guidance](architecture.md) at every scope. Where the structure is
known, explain how components communicate, who owns runtime resources and authoritative state,
what persists, and why boundaries exist. Use a representative flow to make the structure
concrete. Label a proposed flow as such and keep the current path easy to find.

A process diagram alone does not describe the whole architecture. In an Electron client, for
example, explain both main/preload/renderer boundaries and the product subsystems within main and
renderer. Distinguish shared infrastructure from independently owned runtimes.

Keep directory listings and class names subordinate to this explanation. Link to source entry
points as they become available. Keep detailed algorithms, settings defaults, and timing values in
the relevant subsystem guide. Build instructions belong with development guidance. Architecture
can explain build constraints that affect the system structure.

Keep usage instructions in the README or relevant guide accurate for the available system.
Describe what users can do, what they should observe, and how they can recover from errors.

## Quality scorecards

`QUALITY_SCORE.md` is a concise, current scorecard of quality across product domains and
architectural layers. It owns the grading rubric, current grades and rationale, and priority
improvements. Use the [quality guidance](quality.md) to assess and maintain it. Detailed validation
results belong in CI or existing validation records. Track unresolved work in the debt tracker.

## Diagram defaults

When a repository has no diagram conventions, use Mermaid for relationships that are clearer
visually. Match the diagram to the relationship.

| Relationship                                             | Diagram                     |
| -------------------------------------------------------- | --------------------------- |
| Components, dependencies, domains, or process boundaries | Graph or block diagram      |
| Ordered interaction among several participants           | Sequence diagram            |
| Branches, decisions, or validation paths                 | Flowchart                   |
| Constrained lifecycle transitions                        | State diagram               |
| Entities and cardinality                                 | Entity-relationship diagram |
| Temporal phases, dependencies, or parallel work          | Gantt or timeline           |

Use tables for lookup/comparison, prose for rationale, numbered lists for short sequences, and code
blocks for signatures or examples. A diagram should express a meaningful relationship, use named
project concepts, be understandable with its nearby explanation, and avoid volatile implementation
detail. Label a diagram showing an intended design. For mixed diagrams, distinguish planned
elements and connections with labels or a legend. Update diagrams alongside the prose.

## Evidence and maintenance

Verify current claims against source, configuration, tests, or an identified external source.
State the relevant behavior directly and distinguish requirements, proposals, implemented
guarantees, and known gaps. Routine verification does not need a narrated inspection history.

Keep evidence with the claim or decision it supports, using the form appropriate to the document.

| Document                    | Evidence to include                                                                                    |
| --------------------------- | ------------------------------------------------------------------------------------------------------ |
| Design intent and decisions | Source of constraints, reasons for choices, assumptions, and observations that could change a proposal |
| Current guides              | Supporting links, relevant versions, and concise limitations or assumptions affecting current claims   |
| Quality scorecards          | Assessment date, concise grade rationale, relevant limits, and useful supporting links                 |
| Validation records          | Date, applicable version/revision, method or commands, results, and limits of what is proven           |

State the limits of the available evidence. Distinguish observations from prototypes, automated
checks, and human testing. Include versions or environment details when they affect the claim.
Use the [validation guidance](engineering.md#make-behavior-inspectable) when assessing coverage.

Keep updates focused. Remove duplicated assertions, keep index summaries accurate, and fix links
and plain path references when moving files. Follow the repository's heading and link conventions.

Use the [drift audit](engineering.md#reconcile-drift) to check the affected documents during
adoption or repair.
