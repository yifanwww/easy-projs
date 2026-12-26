# Set up a quality scorecard

Use `docs/QUALITY_SCORE.md` or the established equivalent when comparing areas helps prioritize
improvements. Leave the rubric, scope, assessment date, and update criteria in the scorecard so
future contributors can reassess an area independently. Keep its size proportional to the areas
assessed.

## Choose the assessment scope

Read the existing scorecard, architecture, product expectations, and known debt. Identify stable
product domains and the repository's actual architectural layers. Avoid a row per feature, file,
or test suite. Domains describe product capabilities. Layers describe shared structural
responsibilities. Separate tables can help clarify the distinction. Reuse a coherent existing
layout.

For a focused reassessment, inspect the affected areas and preserve unrelated assessments and
their dates. For a repository-wide assessment, account for every identified domain and layer
in scope. State the scope and assessment date accurately.

When only intent exists, defer a new implementation scorecard unless requested. If an existing
scorecard includes planned work, mark it unassessed and link to its design. For a partially
implemented module, state which behavior the grade covers. Evaluate gaps against requirements
that apply today. A planned second adapter earns no credit for coverage and its absence alone
does not lower the grade of the first.

## Apply a consistent rubric

Reuse an established rubric when it defines meaningful grades. If none exists, define one in the
scorecard. Adapt these defaults to the project's expectations.

| Grade      | Meaning                                                                |
| ---------- | ---------------------------------------------------------------------- |
| A          | Meets the area's quality expectations, with no significant known gaps  |
| B          | Generally sound, with bounded gaps that warrant improvement            |
| C          | Significant gaps undermine expected behavior or make changes difficult |
| D          | Systemic problems or recurring failures require substantial repair     |
| Unassessed | Insufficient basis for a defensible grade                              |

Judge applicable concerns such as correctness, reliability, security, maintainability, and
validation confidence against the area's responsibilities. Inspect representative implementation,
boundaries, failure handling, and relevant checks before assigning a grade. A passing test suite,
test count, or completed feature list alone does not establish quality. Explain material weaknesses
in the rationale. Avoid averaging them away in an aggregate score. Limited knowledge is a reason
to mark an area unassessed. A demonstrated validation gap can itself warrant a lower grade.

## Write the current scorecard

Include the rubric, assessment scope/date, and a compact table such as **Area**, **Grade**,
**Rationale**, and **Next improvement**. The rationale should explain the judgment and the most
consequential limitation. Choose an actionable improvement that addresses that limitation.
An area with no significant gap need not invent one. Make the highest-priority improvements easy
to identify by their impact on users, reliability, or future changes.

Ground assessments in source and available validation, while keeping supporting links selective.
Keep detailed commands, test output, and validation history in CI or existing validation records.
Link substantial follow-up to the debt tracker rather than copying its backlog.
Do not create extra evidence documents merely to populate the scorecard.

## Maintain the assessment

Reassess an area when its quality, responsibilities, or significant gaps change. Update its grade,
rationale, next improvement, and assessment date together. Replace obsolete content in place.
Git preserves historical assessments. A routine successful check need not change a grade or append
an entry. Keep area names and the rubric stable enough for meaningful comparison over time. Explain
a material rubric change briefly so readers can interpret it.

When migrating a scorecard dominated by validation evidence, synthesize the current judgments,
retain only useful supporting links, and preserve still-relevant follow-up in its owning tracker.
Run formatting and link checks, and review whether every grade is defensible and the next
improvements follow from the stated weaknesses.
