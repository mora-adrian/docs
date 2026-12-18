# Writing rules

These rules come from five sources:

- the job breakdown from Training Within Industry, which Toyota uses;
- controlled language (ASD-STE100 Simplified Technical English), which aerospace uses;
- plain-language rules for people with ADHD, autism, or dyslexia, and for anyone reading on a loud, busy shop floor;
- the Cloudflare style guide, for grammar, punctuation, links, and UI wording;
- the federal Plain Language Guide Series, from digital.gov.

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
- One term for one thing. Never swap in a synonym for variety. Refer to `vocabulary.md`.
- Never write: should, could, might, may want to, try to, as needed, as appropriate, if possible, when possible, properly, correctly, ensure, make sure that, in order to, etc., and/or, various, appropriate.
- Say exactly what, how much, and when: "every 2 business days", "within 3–5%", "before the vehicle leaves the bay".
- Numbers carry units and limits. A number the shop has not set is exactly "Set by your shop". List it on the shop targets page.
- Use active voice. Name who does it: "The Repair Planner verifies the measurement."

## Literal and calm

- No idioms, metaphors, jokes, slang, or sarcasm. Never write: simply, just, easy, easily, obviously, basically, really, very, quite.
- One exception: the owner's own standards, such as "clean enough to eat off". Use their words in the heading, then define the test in literal terms.
- Professional trade language only. "Disassembly", never "teardown". Refer to `vocabulary.md`.
- Calm and reassuring. Say when something can be undone. Never blame the reader.
- Extreme ownership is a rule about action, not tone: "The problem is yours until…" Never shame or threaten.

## Structure a reader can predict

- **Answer first.** The first sentence says what the page helps you do.
- The same headings, in the same order, for every page of the same type. Refer to `templates.md`.
- One task per page. One action per step. Seven steps or fewer per block. Split longer work into stages.
- **Show the result.** Every task or stage says what "done" looks like.
- **Progressive disclosure.** Essentials stay visible. Edge cases go in a collapsible "Good to know" section.
- Sentence case for headings. A heading names the content, not a slogan.

## Exact labels and two systems

- Bold every on-screen label exactly as the app spells it: select **Save**.
- Say which system each step happens in. Prefix the step with **In CCC ONE:** or **In Console:**.
- Spell out every round trip between systems. Example: "In CCC ONE: open the file, enter the claim number, then save and close. In Console: select **Refresh data**."
- Readers may not know the app. Never skip a step because it seems obvious.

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

## Grammar, punctuation, and UI words

These rules come from the Cloudflare style guide and the Plain Language Guide Series. The checker flags most of them.

**UI words**

- **Select** a button, link, tab, or menu item. Never "click". Use **press** only for keyboard keys.
- **Go to** a screen. Never "navigate".
- **Turn on** and **turn off** a toggle or checkbox. Never "enable" or "disable".
- Use the app's own verb for an action. Console says **Sign in** and **Sign out**, so write "sign in" and "sign out", never "log in".
- Write a UI label without its symbols or trailing ellipsis: **Pair**, not **Pair…**.
- Never write a direction that depends on the layout: above, below, left, right. Name the section or the label instead. "On the screen's top left" is allowed when it is the only way to find a control.

**Words**

- No contractions. Write "do not", "cannot", "it is". An app label keeps its contraction.
- No "e.g.", "i.e.", or "etc." Write "for example", "that is", or the full list.
- No "please". No "the user": write "you". No "we": name the role or the shop.
- No ampersand (&) except in an app label or a proper name. Write "and".
- No slash between words, such as "and/or" or "client/insurer". Write "and", "or", or both words.
- Machines do not think, want, know, or decide. Write what they do: "Console shows", "Rivet lists".
- Inclusive words only: "block list", not "blacklist". No master/slave, sanity check, dummy, or manpower.
- No hidden verbs. Write "decide", not "make a decision". Write "review", not "conduct a review of".
- No noun strings of three or more nouns. Write "the date the client picks up", not "client pickup date field value".
- No wordy phrases: "in order to", "a number of", "is able to", "on a daily basis", "be responsible for", "prior to", "via". Refer to `vocabulary.md`.
- No double negatives and no exceptions to exceptions. State the rule in the positive.

**Punctuation**

- Use the Oxford comma: "texts, emails, and calls".
- Avoid semicolons. Write two sentences.
- No exclamation points, except inside a quoted app message.
- Use straight quotes, never curly quotes.
- Use an em dash sparingly, with a space on each side. Use "—" alone for an empty table cell.
- No period at the end of a heading.

**Numbers**

- Spell out zero through nine in body text: "three photos", "two people".
- Use digits for 10 and up, for a number with a unit ("5 minutes", "3%", "40 miles"), and for any number the app shows.
- Write "to" in a range, never an en dash: "3 to 5%", "24 to 48 hours".
- Put a space between a number and its unit, except %: "40 miles", "3%".

**Headings**

- Sentence case. Descriptive. Shorter than the text under them.
- Not a question. Not a gerund: "Move a card", not "Moving a card".
- Three heading levels at most below the page title (`##`, `###`). Never `####`.

**Lists and tables**

- Introduce every list and table with a complete sentence that ends in a colon.
- Numbered lists for steps in order. Bullets for facts and options.
- List items are parallel. Each numbered step starts with a command.
- End a list item with a period only when it is a full sentence.
- Keep a bulleted list to about six items. A list needs three items or more; two items fit in a sentence.
- Tables: four columns or fewer, sentence-case headers, one sentence per cell, no table inside a numbered step.

**Links**

- "For more information, refer to [Page title](/path)." or "To do something, refer to [Page title](/path)." Short form inside a table cell or a step: "Refer to [Page title](/path)."
- Never "see", "learn more", "read more", "here", or "this page" as link text.
- Link text is the destination's title, and unique on the page.
- Link pages both ways: a task page links its overview, and the overview links the task.

**Notes and procedures**

- **Note** for extra information. **Warning** for a hazard, or for an action that breaks something or cannot be undone. **Tip** for a better way.
- A note is three sentences or fewer. One note of each type per section at most.
- Put the main answer in the page text, never only inside a tab or an accordion.
- Explain why before how: the purpose of a step, then where, then the action.
- Mark an optional step with "(Optional)" at the start of its title.
- A one-step task goes in a sentence, not a numbered list.

**Page descriptions**

- One or two sentences. Name the feature and say what the page helps the reader do.
- Never start with "This page", "Learn", or "Learn how to".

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
