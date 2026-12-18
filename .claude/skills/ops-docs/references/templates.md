# Templates

Each document type has one layout. Use its headings in this order. Omit a section that would be empty. In the Console docs repo, the components (`SopMeta`, `KeyPoint`, `Steps`, `TaskMeta`) come from `/snippets/ui.jsx`. Outside the repo, use the same headings as plain Markdown.

Contents: phase SOP · job breakdown steps · foundation page · role standard work · 5S area standard · audit sheet · checklist · how-to guide · best-practices page · background page · matrices · decision table · escalation ladder.

---

## Phase SOP

One SOP per phase of the repair. Title `SOP <n>: <Phase>`. Use the shop's plain name for the phase ("Paint", not "Refinish (paint)").

```mdx
---
title: "SOP 12: Body and panel repair"
sidebarTitle: "12. Body and panel repair"
description: "One sentence: the outcome of the phase."
---

import { SopMeta, KeyPoint } from "/snippets/ui.jsx";

One sentence: what this procedure covers and who it is for.

<SopMeta by="Who does the work" helpers="Roles that help" status="The Console status" starts="The trigger" done="The exit condition" time="The time standard" wip="The standard work in process. Set by your shop." owner="The document owner" />

## Why this phase matters
Three sentences or fewer: the defect or delay this phase prevents, and what it costs.

## Before you start
| Must be true | Where to check |
Then one line of supplies at the station.

## Standard work
### <Stage name>          (each stage is a Steps block of 7 steps or fewer)

## Quality gate
1. ☐ Each check, matching the app's checks where they exist.
**Who verifies:** the role, and how. Name the hold-point verifier.

## Stop the line
| When you see | Do this | Tell |

## 5S at this station
| S | Standard |        (physical areas only; link the 5S page for the audit)

## Records in the file
- What goes into the repair order, labeled how.

## Measures
| Measure | Target | How to check |   (target is a number or "Set by your shop")

## Related resources
```

- 700–1,300 words.
- Never write a version number or a date in the page. The site shows "Last updated <Month D, YYYY>" under the title.
- `starts` and `done` are observable facts, not opinions: "Every Body check is answered", not "Body is finished".

## Job breakdown steps

Each step has three layers: the important step (the title), the action (the body), and the key point with its reason.

```mdx
<Step title="Disconnect power">
  Disconnect the 12-volt battery as the OEM procedure says.

  <KeyPoint type="safety" why="Welding with the battery connected can set off an airbag.">Follow the OEM order and wait time.</KeyPoint>
</Step>
```

- The title is a verb and an object.
- The body is one action. Start it with **In CCC ONE:** or **In Console:** when the step happens in software.
- Key point types:
  - `safety`: it keeps someone from getting hurt.
  - `quality`: it makes or breaks the result.
  - `technique`: the knack that makes the step easier.
  - `hold`: a second person verifies before the work goes on. Name that role.
- Most steps have no key point or one, never more than three. If everything is a key point, nothing is.
- Every key point has a `why`. Trade knowledge is a valid reason.
- A safety key point goes first in its step. A hazard for a whole stage goes in a `<Warning>` before the stage.
- MDX: put the step text on its own line, then a blank line, then each `<KeyPoint>`. It fails to compile otherwise.

## Foundation page

Foundation pages hold shop-wide standards: lean principles, the quality system, 5S, visual standards, daily management, and document control.

```mdx
One sentence: what this page sets.

<SopMeta owner="General Manager" />

## <The standard, stated as a testable rule>
## Who owns it
## How it is checked        (who, how often, pass or fail)
## <Forms or sheets>        (printable)
## Related resources
```

## Role standard work

One page per role or specialist position.

```mdx
One sentence: what you own. One sentence: why it matters.

<SopMeta owner="..." />

## Your SOPs
| SOP | Your part |          each row starts "Lead." or "Helper."
## Your day
| When | Do this | SOP |
## Your week
## Your month
## Handoffs
Accept work only when it meets its standard. Until you accept it, it is the sender's.
| You receive | From | The standard it must meet |
| You hand off | To | The standard it must meet |
## When to stop and escalate
| When you see | Tell | How fast |
## Your quality checks
1. ☐ ...
## Related resources
```

- 400–800 words.
- Every task link appears once on the page.
- A Related link that already appears in a table is a duplicate. Delete it.

## 5S area standard

One row per area. Each cell is testable by looking.

| Area | Set in order: a marked home for | Sort: never kept here | Shine: the area passes when |
| --- | --- | --- | --- |
| Paint prep, booth, and mixing room | Masking supplies, spray-out cards, mixing cups, filters | Open containers, expired materials | Booth walls, floor, and filters free of dust and overspray build-up. Mixing bench wiped after each mix. |

- Include front-of-house areas: client lounge, restrooms.
- Include every client's vehicle in the shop as an area.
- The pass test is the white-glove test in `principles.md`.

## Audit sheet

A printable, pass-or-fail sheet. One sheet per area.

```text
Area: ____ Date: ____ Area owner: ____ Auditor: ____ Rotating auditor: ____

Sort
- ☐ ...
Set in order
- ☐ ...
Shine
- ☐ A white glove picks up no dust, grit, overspray, or residue.
Standardize
- ☐ ...
Sustain
- ☐ Every fail from the last check is closed.

Result: ☐ Pass ☐ Fail    Actions, owners, and due dates: ____
```

An area passes only when every box is checked. A fail gets an action, an owner, and a due date.

## Checklist

- Each line starts with ☐ and is one observable fact. Write "Gaps match the undamaged side within the OEM value", not "Check the gaps".
- Order the lines in the sequence the work happens.
- Under the list, name who verifies and where the result is recorded.
- When the app has checks for this step, match its wording and order. Bold the app's exact check label.

## How-to guide (one task)

```mdx
---
title: "Verb plus object"
description: "One sentence: what you will accomplish."
---

<TaskMeta who="Role" where="Screen › **Tab**" time="1 minute" need="What must be true first" />

One or two sentences: what this does and when you use it.

## Steps
## Check that it worked
## If something goes wrong
| What you see | What to do |
## Good to know          (collapsible; edge cases only)
## Related resources
```

150–450 words. The title is a verb plus an object: "Text a client", not "Texting".

## Best-practices page

Title: `<Topic> best practices`.

```mdx
One sentence: what these practices help you do.

## Do this
| Practice | Why it helps |
## Avoid this
| Mistake | What happens | Do this instead |
## Limits to know        (only limits verified in the app's code)
| Limit | Details |
## Related resources
```

- 500 words or fewer.
- Every practice is something the app supports, or something the shop has decided.

## Background page ("What X does")

Explains a feature, not a task. Cover what it reads and what it gives you. Use a two-column "Does | Doesn't" table and a `## Limitations` section. 750 words or fewer. For AI features, say plainly that the feature retrieves, summarizes, classifies, drafts, and recommends. It never decides coverage, liability, or delivery dates.

## Matrices

Use words, not letters. "Lead / Helper / Verifies", never RACI codes.

| Task | Client Advocate | Repair Planner | Production Manager |
| --- | --- | --- | --- |
| Verify the structural measurement | — | Verifies | Told |

- Use ✅ or — with a word beside it. Never color alone. Never a symbol-only cell.
- One row per task, in the order the repair needs it.
- A training matrix lists people against SOPs. Each cell says "Signed off <date>", "In training", or "—".

## Decision table

| If | Then |
| --- | --- |
| The insurer approves within about 10% of the estimate | Order the parts the same day. |
| The insurer is far off | Tell the Client Advocate and the General Manager. |

Use a flowchart only when the decision branches more than twice or loops.

## Escalation ladder

| Problem | First owner | Escalate to | Time limit |
| --- | --- | --- | --- |

Start the section with the ownership rule: "The problem stays yours until they say 'I have it.'"
