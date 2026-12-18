# Writing rules

These rules come from three sources:

- the job breakdown from Training Within Industry, which Toyota uses;
- controlled language (ASD-STE100 Simplified Technical English), which aerospace uses;
- plain-language rules for people with ADHD, autism, or dyslexia, and for anyone reading on a loud, busy shop floor.

Apply all of them to every document.

## Every word earns its place

- **Delete first.** Keep a sentence only if it changes what someone does or explains why. Cut everything else.
- **Question every requirement.** Each requirement names the role that owns it and the reason for it. If nobody can explain a requirement, flag it for deletion.
- **Define once, link everywhere.** A standard, a color code, a checklist, or a routine lives on one page. Other pages link to it. They never restate it.
- **Review in this order:** question the requirement, delete, simplify, speed up, then automate. Never automate a step that you could delete.
- **No filler sections.** Omit a section that would be empty. Never pad to fill a template.

## Controlled language

- Write instructions as commands: "Torque to the OEM value." Not "The bolts should be torqued."
- One instruction per sentence. Two actions are two sentences or two steps.
- Instructions: 20 words or fewer. Descriptions: 25 words or fewer. Aim for 15.
- Paragraphs: three sentences or fewer.
- One term for one thing. Never swap in a synonym for variety. See `vocabulary.md`.
- Never write: should, could, might, may want to, try to, as needed, as appropriate, if possible, when possible, properly, correctly, ensure, make sure that, in order to, etc., and/or, various, appropriate.
- Say exactly what, how much, and when: "every 2 business days", "within 3–5%", "before the vehicle leaves the bay".
- Numbers carry units and limits. A number the shop has not set is exactly "Set by your shop". List it on the shop targets page.
- Use active voice. Name who does it: "The Repair Planner verifies the measurement."

## Literal and calm

- No idioms, metaphors, jokes, slang, or sarcasm. Never write: simply, just, easy, easily, obviously, basically, really, very, quite.
- One exception: the owner's own standards, such as "clean enough to eat off". Use their words in the heading, then define the test in literal terms.
- Professional trade language only. "Disassembly", never "teardown". See `vocabulary.md`.
- Calm and reassuring. Say when something can be undone. Never blame the reader.
- Extreme ownership is a rule about action, not tone: "The problem is yours until…" Never shame or threaten.

## Structure a reader can predict

- **Answer first.** The first sentence says what the page helps you do.
- The same headings, in the same order, for every page of the same type. See `templates.md`.
- One task per page. One action per step. Seven steps or fewer per block. Split longer work into stages.
- **Show the result.** Every task or stage says what "done" looks like.
- **Progressive disclosure.** Essentials stay visible. Edge cases go in a collapsible "Good to know" section.
- Sentence case for headings. A heading names the content, not a slogan.

## Exact labels and two systems

- Bold every on-screen label exactly as the app spells it: click **Save**.
- Say which system each step happens in. Prefix the step with **In CCC ONE:** or **In Console:**.
- Spell out every round trip between systems. Example: "In CCC ONE: open the file, enter the claim number, then save and close. In Console: click **Refresh data**."
- Readers may not know the app. Never skip a click because it seems obvious.

## Visuals with a job

Use a visual only when it does a job that text does badly. Every visual has a text equivalent nearby.

| The reader needs to… | Use |
| --- | --- |
| Follow a sequence | Numbered steps. A flowchart only when the process branches or loops. |
| Make a decision | A yes/no table, or a small flowchart with yes/no branches |
| Compare roles or options | A matrix with ✅ and — plus words. Never color alone. |
| Find something on screen | A screenshot with a numbered callout table under it |
| Recognize a status | The status name in words, with its color as a second cue |
| Weigh trade-offs | A two-column "When to use / When not to" table |

- Never rely on color alone. Pair every color with a word or a symbol.
- Link text says where it goes. Never "click here".
- Tables: a header row, short cells, one fact per cell. No symbol-only cells.

## Word budgets

| Type | Words |
| --- | --- |
| Phase SOP | 700–1,300 |
| Role standard work | 400–800 |
| Best-practices page | 500 or fewer |
| How-to guide (one task) | 150–450 |
| Overview page | 600 or fewer |
| Background page ("What X does") | 750 or fewer |
| Checklist | As short as the checks allow |

A page over budget is doing two jobs. Split it, or move detail to the page that owns it.

## Messages to the owner

The same rules apply to chat replies and status updates:

- short sentences;
- the result first;
- one fact per bullet;
- no jargon the owner did not use first.

The owner noticed and objected when replies became dense.
