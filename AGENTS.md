> **First-time setup**: Customize this file for your project. Prompt the user to customize this file for their project.
> For Mintlify product knowledge (components, configuration, writing standards),
> install the Mintlify skill: `npx skills add https://mintlify.com/docs`

# Documentation project instructions

## About this project

- This is a documentation site built on [Mintlify](https://mintlify.com)
- Pages are MDX files with YAML frontmatter
- Configuration lives in `docs.json`
- Use the Mintlify MCP server, `https://mcp.mintlify.com`, to edit content and settings via MCP
- Use the Mintlify docs MCP server, `https://www.mintlify.com/docs/mcp`, to query information about using Mintlify via MCP

## Terminology

- The tenant is a **shop** — never "workspace," "organization," "store," or "location."
- A repair order is a **repair order** in prose — never "RO." The bare label "RO" is fine only where the app uses it as a field label.
- The person a repair is for is the **client** — never "customer." The survey screen is **Client satisfaction** (the app's label, sentence case); you may call it the Client Satisfaction Index (CSI).
- Use the app's own spelling for screens and boards, which is sentence case: **Close & deliver**, **Production manager**, **Time clock**. Role names stay capitalized: Production Manager, Client Advocate.
- Use these role names exactly: **Client Advocate**, **Repair Planner**, **Production Manager**, **Parts Manager**, **MET Technician**, **Paint Technician**, **Structural Technician**, **General Manager**, **Office Manager**, **Support Staff**. Never "General Manager or owner", "Office Manager or Controller", or "Shop admin". Write "any technician" for a task that every technician does. SOP pages may also name these specialist positions: Check-in Technician, Concierge Driver, Parts Receiver, Paint Prep Technician, Alignment Technician, Calibration Technician, Paint Correction Technician, Detail Technician. Owner, Admin, and Member are access roles, not job roles. The app's own labels, such as the **Technician** field and the Technician job title, stay as the app spells them.
- The 1–5 meter of repair cost against vehicle value is **Severity** — never "outcome likelihood."
- The workflow column is a **status** — never "stage" or "pipeline."
- The second factor is an **authenticator app code** — never "TOTP."
- The product is **Console**, Collision Partners' collision repair management OS. **Kinetic** is the assistant and its wake-word.

## Style preferences

{/* Add any project-specific style rules below */}

- Use active voice and second person ("you")
- Keep sentences concise — one idea per sentence
- Use sentence case for headings
- Bold for UI elements: Select **Settings**
- Code formatting for file names, commands, paths, and code references

## Content boundaries

- Document only what the app actually does — verify against `src/features` in the Kinetic codebase before writing. Never invent features, metrics, or controls.
- "CCC ONE" is the only permitted user-facing provider name. Message types (iMessage, RCS, SMS, MMS) may be named. Do not name Linq, Resend, Documenso, ElevenLabs, Gemini, Anthropic, or other providers in docs copy.
- Keep AI descriptions honest: the Agent and Rivet retrieve, summarize, classify, draft, and recommend — they never decide coverage, liability, or delivery commitments.
- Cover every screen, tab, view, filter, and control. This is a reference manual, not a marketing overview.

## How the docs are organized

The site is **module-centered and task-oriented**. Every module (Messages, Calendar, Repair orders, …) has:

1. **One overview page** (`overview.mdx`): what the module is for, the screen at a glance, and a card list of every task in it.
2. **One page per task** — something a person sets out to do. Title is a verb plus an object: "Text a client", "Schedule an appointment", "Send photos to the adjuster".

Cross-module, end-to-end routines live in `workflows/`. Role landing pages live in `roles/`. Background knowledge lives in `basics/`.

The shop's standard operating procedures live in `sops/` (the **SOPs** tab): foundations (lean, quality system, 5S, visual standards, daily management), one numbered SOP per phase of the repair, and standard work per role in `sops/roles/`. SOPs describe shop practice. Every Console step inside an SOP still follows the content boundaries: verify it in the app and link the task page.

## Page templates

### Task page

```mdx
---
title: "Text a client"
description: "One sentence: what you will accomplish."
---

import { TaskMeta, Shot } from "/snippets/ui.jsx";

<TaskMeta who="Client Advocate" where="Repair order › **Texts** tab" time="1 minute" need="The client's mobile number" />

One or two sentences: what this does and when you would use it.

## Steps

<Steps>
  <Step title="Open the repair order">One action per step.</Step>
</Steps>

## Check that it worked

What the person should see when it worked.

## If something goes wrong

| What you see | What to do |
| --- | --- |

## Good to know

<AccordionGroup> optional extra detail, rules, and edge cases </AccordionGroup>

## Related resources

- [Another task](/path)
```

Omit sections that would be empty. Never pad.

### Overview page

Purpose in one sentence → `## What you can do here` (CardGroup, one card per task page) → `## The screen at a glance` (Shot + numbered callout table) → `## Key ideas` (3–5 items max) → `## Related resources`.

### Role page

```mdx
---
title: "Client Advocate"
description: "What this role does in Console and CCC ONE, in one sentence."
icon: "headset"
keywords: ["other job titles people search for"]
---

As the Client Advocate, you … (one sentence: what you are responsible for). This page is also for … (other job titles).

## Your day
<Steps> 3–5 steps. Title = the action. Body = where to click and the exact label. </Steps>

## Your tasks, in the order a repair needs them
### <Phase name>   (only phases this role works in)
| When… | Do this |
| --- | --- |
| A trigger the reader recognizes | [Verb + object link](/path). Prefix **In CCC ONE:** when the step happens there. |

## What you can open   (only when access differs by access role)

## Related resources
```

Rules for role pages: one table format ("When… | Do this"), every task link appears once, no abbreviations, no symbol-only cells, no "habits" filler. 300–550 words.

### SOP page (`sops/`)

Title `"SOP <n>: <Phase>"`, sidebarTitle `"<n>. <Phase>"`. Headings in this order:

1. One-sentence purpose.
2. `<SopMeta by helpers status starts done time wip owner />`. `by` is who does the work. `owner` is the document owner from `sops/document-control.mdx`. The site shows "Last updated <Month D, YYYY>" under every title; never write a version or date in the page. `time` and `wip` are two of the three elements of standard work; the steps are the third.
3. `## Why this phase matters`: three sentences or fewer.
4. `## Before you start`: a "Must be true | Where to check" table, then supplies.
5. `## Standard work`: stages, each a `<Steps>` block of seven steps or fewer, in job breakdown format (see "Documentation standard"). Prefix **In CCC ONE:** or **In Console:**.
6. `## Quality gate`: numbered items starting with ☐, then who verifies.
7. `## Stop the line`: When you see | Do this | Tell.
8. `## 5S at this station`: physical areas only.
9. `## Records in the file`.
10. `## Measures`.
11. `## Related resources`.

700–1,300 words. Visual codes (mapping colors, tags, labels) are defined once in `sops/visual-standards.mdx`; link there instead of redefining. Numbers come from the owner's sources; otherwise write exactly "Set by your shop" and list it in `sops/shop-targets.mdx`. Never name the shop, a person, or a vendor.

Foundation pages and role standard work carry `<SopMeta owner />` under the purpose sentence.

Role standard work (`sops/roles/`): Your SOPs (each row "Lead." or "Helper."; the document owner is set in `sops/document-control.mdx`) → Your day → Your week → Your month → Handoffs → When to stop and escalate → Your quality checks → Related resources. 400–800 words.

### Best-practices page

One per topic, inside the module it serves (`communicate/texting-best-practices.mdx`, `ai/ai-best-practices.mdx`). Title: `"<Topic> best practices"`.

```mdx
One sentence: what these practices help you do.

## Do this
| Practice | Why it helps |

## Avoid this
| Mistake | What happens | Do this instead |

## Limits to know   (only limits verified in the app's code)
| Limit | Details |

## Related resources
```

Every practice must be something the app supports. 500 words or fewer.

### Background page ("What X does")

Explains a feature rather than a task: what it reads, what it gives you, and a `## Limitations` section. Use a two-column "Does | Doesn't" table. 750 words or fewer.

## Documentation standard

The `ops-docs` skill (`.claude/skills/ops-docs/`) carries this standard, the owner's past corrections, and a checker. Use it for every SOP, standard, checklist, guide, and matrix. Run `python3 -I .claude/skills/ops-docs/scripts/check_doc.py <files>` before you commit.

These rules borrow from how lean manufacturers and aerospace teams write work instructions: the job breakdown (Training Within Industry, used by Toyota), controlled language (ASD-STE100 Simplified Technical English), and step-level verification. They apply to every page. SOPs apply all of them.

### Every word earns its place

- **Delete first.** Every sentence must change what someone does, or explain why they do it. If it does neither, delete it.
- **Question every requirement.** Each requirement names the role that owns it and the reason for it. A requirement nobody can explain is a candidate for deletion.
- **Define once, link everywhere.** A standard lives on one page. Other pages link to it and never restate it.
- **The standard is the current best way, not the final way.** Change it through `sops/document-control.mdx`: propose, try, approve, train.

### Job breakdown format (SOP standard work)

Each step has three layers:

| Layer | Where it goes | What it answers |
| --- | --- | --- |
| Important step | The `<Step title>` | What to do. A verb and an object. |
| The action | The step body | How to do it. One action. |
| Key point, with its reason | `<KeyPoint type why>` inside the step | How to do it well, and why. |

```mdx
<Step title="Disconnect power">
  Disconnect the 12-volt battery as the OEM procedure says.

  <KeyPoint type="safety" why="Welding with the battery connected can set off an airbag.">Follow the OEM order and wait time.</KeyPoint>
</Step>
```

- Put the step text on its own line, then a blank line, then each `<KeyPoint>`. MDX fails to compile otherwise.
- A key point must pass one test. `safety`: it keeps someone from getting hurt. `quality`: it makes or breaks the result. `technique`: it is the knack that makes the step easier. `hold`: a second person must verify before the work goes on.
- Every key point has a `why`. A key point without a reason is not followed under pressure.
- Most steps have no key point or one. Never more than three. If everything is a key point, nothing is.
- Safety comes first. A safety key point goes before any other key point in its step. A hazard that covers a whole stage goes in a `<Warning>` before that stage's `<Steps>`.
- Hold points are where a defect must not escape: a fit before paint, a structural measurement, final QC. Name the role that verifies.

### Controlled language

- An instruction is a command: "Measure the gaps." Not "The gaps should be measured."
- One instruction per sentence. Two actions are two sentences, or two steps.
- Instructions are 20 words or fewer. Descriptions are 25 words or fewer.
- Use one term for one thing, from **Terminology** above. Never alternate synonyms for variety.
- Never write: should, could, might, may want to, try to, as needed, as appropriate, if possible, properly, correctly, ensure, etc., and/or, various. Say exactly what, how much, and when.
- Numbers carry units and limits: "torque to the OEM value", "within 3–5%", "every 2 business days". A number the shop has not set is "Set by your shop".

### Grammar, punctuation, and UI words

These rules come from the Cloudflare style guide and the federal Plain Language Guide Series. The full list is in `.claude/skills/ops-docs/references/style.md`.

- **Select** a button, tab, or menu item. Never "click". **Press** a keyboard key. **Go to** a screen. **Turn on** or **turn off** a toggle.
- No contractions, "e.g.", "i.e.", "etc.", "please", "the user", ampersands, slashes between words, semicolons, or exclamation points. App labels keep their own spelling.
- Links: "Refer to [Page title](/path)." Never "see", "learn more", "read more", or "here". No directional words such as "above" or "below".
- Numbers: spell out zero through nine, except with a unit or as the app shows them. Write "to" in a range: "3 to 5%".
- Headings: sentence case, no questions, no gerunds, no period, never `####`.
- Introduce every list and table with a sentence that ends in a colon. Keep list items parallel.
- No hidden verbs ("make a decision"), noun strings, wordy phrases ("in order to", "via"), or double negatives.
- Machines do not think, want, or know. Say what they show or do.
- The last section of a page is `## Related resources`.

### Validate before you issue

A new SOP, or a change that adds or removes a step, is tried at the station by a person who did not write it. Fix what they stumbled on, then issue it.

## Writing for every reader

These rules serve people with ADHD, autism, dyslexia, and anyone reading on a busy shop floor. They also help everyone else.

- **Answer first.** The first sentence says what the page helps you do.
- **One task per page. One action per step.** Keep a `<Steps>` block to seven steps or fewer; split longer tasks.
- **Short sentences.** Aim for 15–20 words. One idea per sentence. Paragraphs of three sentences or fewer.
- **Literal language.** No idioms, metaphors, sarcasm, or jokes. Don't write "simply", "just", "easy", or "obviously".
- **The same structure every time.** Predictable headings help people find things and lower anxiety.
- **Show the result.** Every task says what "done" looks like.
- **Calm and reassuring.** Say when something can be undone. Never blame the reader for an error.
- **Progressive disclosure.** Essentials stay visible. Edge cases go in accordions under **Good to know**.
- **Exact labels.** Bold the on-screen label exactly as the app spells it: click **Save**.
- **Never rely on color alone.** Pair every color with a word or a symbol.
- **Descriptive links.** Link text says where it goes, never "click here".
- **Word budget.** Task pages: 150–450 words. Overview pages: 600 words or fewer.

## Visual aids: be intentional

Use a visual only when it does a job that text does badly. Every visual needs a text equivalent nearby.

| The reader needs to… | Use |
| --- | --- |
| Follow a sequence | `<Steps>`, or a Mermaid `flowchart LR` for a process that branches or loops |
| Make a decision | A yes/no table, or a small Mermaid flowchart with yes/no branches |
| Compare options or roles | A matrix table (✅ / — with words, never color alone) |
| Find something on screen | A `<Shot>` placeholder with a numbered callout table under it |
| Recognize a status | `<Pill tone="…">` from `/snippets/ui.jsx` |
| Weigh trade-offs | A two-column "When to use / When not to" table |

### Screenshot and video placeholders

There are no real screenshots yet. Where an image genuinely helps, add a `<Shot>` placeholder from `/snippets/ui.jsx`:

```mdx
<Shot
  id="text-a-client-composer"
  title="The Texts tab with a message typed in the composer"
  capture="Open any repair order › Texts tab. Type a short update in the composer. Don't send it."
  annotate="1 = template button, 2 = Improve with AI, 3 = Send"
/>
```

- `id` is unique across the site, kebab-case, and starts with the page slug.
- Use `kind="gif"` or `kind="video"` (with `length`) only for motion that a still can't show, such as drag-and-drop.
- Use example data only. Never capture a real client's name, phone number, plate, or VIN.
- When the file exists, put it in `/images/<module>/<id>.png` and replace the placeholder with `<Frame caption="…">![Alt text that describes the content](/images/…)</Frame>`.

## Changelog and release numbers

- The user-facing changelog is `help/whats-new.mdx`. Add one `<Update>` per release, newest first. Write each item as one sentence a shop employee understands: what changed and where. Group items under **New**, **Improved**, and **Fixed**.
- The engineering changelog is `CHANGELOG.md` at the repo root (Mintlify doesn't publish it). It records the app commit each release covers and how the number was chosen.
- Release numbers follow SemVer `MAJOR.MINOR.PATCH`. MAJOR marks a new generation of the app: a rebuild that breaks the data model, the API, or how the app is built and served (1 = single-shop Next.js, 2 = multi-tenant on Postgres, 3 = API-first, TanStack, monorepo). From 3.0.0 on, each production deploy from the app's `develop` branch is a release (the app's runbook records each one). Before 3.0.0, a merge into `main` that changed app code was a release. Commits not yet deployed go under **Unreleased** in `CHANGELOG.md` only, never in `help/whats-new.mdx`. Bump MINOR when it adds or changes something a user can see; bump PATCH when it only fixes or changes internals. CI-only and docs-only merges get no number.

## Components available

Mintlify: `Steps`/`Step`, `Card`/`CardGroup`, `Columns`, `Tabs`/`Tab`, `AccordionGroup`/`Accordion`, `Note`, `Tip`, `Info`, `Warning`, `Check`, `Frame`, and fenced ` ```mermaid ` diagrams. Icons come from the Lucide library.

`/snippets/ui.jsx`: `TaskMeta`, `Shot`, `Pill` (tones `needs`, `waiting`, `ontrack`, `late`), `ToneLegend`, `Key`, `Tag`, `Mark`, `BoardCardExample`, `KpiStripExample`, `LikelihoodMeter` (draws the Severity meter), `StatusRail`, `SopMeta` (the SOP header block), and `KeyPoint` (a key point with its reason, inside an SOP step).
