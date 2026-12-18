---
name: ops-docs
description: Write or revise operations documents the way this owner wants them, for a lean, OEM-certified luxury collision shop and its Console app. Covers SOPs, role standard work, 5S standards and audits, checklists, quality gates, best-practices pages, how-to guides, training material, and matrices. Use it whenever you draft, edit, spot-check, or review any of these, in the docs repo or anywhere else, even when the request only says "write up the process", "make a checklist", or "clean up this page".
---

# Operations documents, the owner's way

The owner runs the shop on lean principles: first principles, Toyota-style standard work, extreme ownership, and a clean-room standard of quality. The documents must read like a work instruction from Toyota or SpaceX. A person on a busy shop floor follows them on the first read.

Read these before you write:

- `references/style.md`: the writing rules. Always read it.
- `references/templates.md`: the layout for each document type. Read the section for the type you are writing.
- `references/principles.md`: the operating rules every document carries: ownership, stop the line, handoffs, 5S, hold points.
- `references/vocabulary.md`: the words to use and the words never to use.
- `references/feedback-log.md`: what the owner corrected before, and the rule each correction set. Read it before your first draft in a session.
- `references/decisions.md`: process facts the owner has already decided. Do not ask these again.
- `references/questions.md`: what to ask the owner, what to decide yourself, and how to ask.

When you work in the Console docs repo, its `AGENTS.md` also applies. Where they differ, `AGENTS.md` wins for site structure and components. This skill wins for wording and shop practice.

## Workflow

### 1. Find the facts before you write

- Read the current page and its neighbors. Find where the standard already lives. Define each standard on one page and link to it everywhere else.
- Check every app step in the app's source code. Never document a button, a field, or a feature you have not seen in the code.
- List every open question about the process, the flow, roles and responsibilities, or the standard. **Ask the owner. Do not assume.** Use `references/questions.md` to ask well: few questions, concrete options, your recommendation first.
- A question about wording or layout is yours to decide. A question about how the shop works is the owner's.

### 2. Match the size of the change to the request

- "Spot check", "tweak", "refine", or "fine-tune": change only what the owner named and what it touches. Do not rewrite pages. Do not restructure.
- "Make", "write", or "create": write the full document from the template.
- When a change to one rule touches other pages (a renamed SOP, a new routine, a changed audit rhythm), update every page that points to it. Search for the old term and its links.

### 3. Draft from the template

Use the template for the type. Then apply the style rules line by line. The short version:

- Answer first. The first sentence says what the page helps you do.
- One instruction per sentence. Instructions of 20 words or fewer.
- Commands, not descriptions: "Measure the gaps."
- Exact numbers with units, or exactly "Set by your shop".
- Every requirement names the role that owns it and the reason for it.
- Delete every sentence that does not change what someone does or explain why.

### 4. Check the draft

Run the checker on every file you wrote or changed:

```bash
python3 -I .claude/skills/ops-docs/scripts/check_doc.py <files or folders>
```

It reports:

- long sentences, banned words, and house-vocabulary mistakes;
- the reading grade and the word budget;
- the SOP and role-page section order;
- `SopMeta` fields;
- the key point rules.

It exits 1 on any error. Fix every error. Read each warning and fix it unless it is a list or a quote.

The checker skips these, so they may use any word:

- **bold** text: exact app or CCC ONE labels;
- *italic* text: quoted app messages;
- "quoted" examples.

Bold every label you copy from software. That is the rule, and it also tells the checker the word is not yours.

Then read the page as a new hire on the shop floor. Could they do the work from this page alone, without asking a question? If not, fix the place they would stop.

In the docs repo, also run the site checks from `AGENTS.md` (MDX compile, `mint broken-links`).

### 5. Report back in plain words

The readability rules apply to your messages to the owner, too.

- Lead with what changed. Use short bullets, one fact each.
- Name pages by their titles, not file paths.
- List each assumption you made, as a question the owner can answer.
- No jargon the owner did not use first. No long summaries.

Push to `main` only when the owner asks.
