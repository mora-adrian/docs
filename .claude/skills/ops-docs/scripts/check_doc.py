#!/usr/bin/env python3
"""Check operations documents against the owner's writing standard.

Usage: python3 -I check_doc.py <file-or-folder> [...]

Reads .md and .mdx files. Prints errors (must fix) and warnings (fix unless
the text is a list, an app label, or a quote). Exits 1 when any error exists.
"""
import os
import re
import sys

VAGUE = [
    "should", "could", "might", "may want to", "try to", "as needed", "as appropriate",
    "if possible", "when possible", "properly", "correctly", "ensure", "ensures",
    "make sure that", "in order to", "etc", "and/or", "various", "appropriate",
    "simply", "just", "easy", "easily", "obviously", "basically", "really", "very",
    "quite", "click here",
]
VOCAB = [  # (pattern, use instead)
    (r"(?i)\bcustomers?\b", "client"),
    (r"(?i)\btear[- ]?downs?\b", "disassembly"),
    (r"\bRO\b", "repair order (RO only as the app's field label)"),
    (r"Refinish \(paint\)", "Paint"),
    (r"General Manager or owner", "General Manager"),
    (r"Office Manager or Controller", "Office Manager"),
    (r"\bShop admin\b", "Support Staff"),
    (r"\boutcome likelihood\b", "Severity"),
    (r"\bTOTP\b", "authenticator app code"),
    (r"\bpipeline\b", "status"),
    (r"\d+\.\d+ · Issued", 'no version numbers; the site shows "Last updated <date>"'),
    (r"\bLast modified\b", "Last updated"),
]
PASSIVE = re.compile(
    r"\b(is|are|was|were|be|been|being)\s+(\w+ed|done|made|sent|set|shown|given|taken|written|kept|held|paid|built|found|seen|known|put|left|run)\b",
    re.I,
)
SOP_HEADINGS = ["Why this phase matters", "Before you start", "Standard work", "Quality gate",
                "Stop the line", "5S at this station", "Records in the file", "Measures", "Related"]
ROLE_HEADINGS = ["Your SOPs", "Your day", "Your week", "Your month", "Handoffs",
                 "When to stop and escalate", "Your quality checks", "Related"]
# Omit a section that would be empty: an office phase has no station, and a
# specialist may have no weekly or monthly duties.
OPTIONAL = {"5S at this station", "Your week", "Your month"}


def frontmatter(text):
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    fm = {}
    if m:
        for line in m.group(1).splitlines():
            if ":" in line:
                k, v = line.split(":", 1)
                fm[k.strip()] = v.strip().strip('"')
        text = text[m.end():]
    return fm, text


def prose(text):
    """Visible prose: no code, imports, tags, link targets, or markup."""
    t = re.sub(r"```.*?```", "", text, flags=re.S)
    t = re.sub(r"^import .*$", "", t, flags=re.M)
    t = re.sub(r"<Shot.*?/>", "", t, flags=re.S)
    t = re.sub(r'<KeyPoint[^>]*why="([^"]*)"[^>]*>', r" \1. ", t)
    t = re.sub(r"<[^>]+>", " ", t)
    t = re.sub(r"\]\([^)]*\)", "]", t)
    t = re.sub(r"`[^`]*`", "", t)
    return t


def sentences(t):
    out = []
    for line in t.splitlines():
        if re.match(r"^\s*\|?\s*:?-{3}", line):
            continue
        for cell in line.split("|"):
            cell = re.sub(r"^\s*(#+|[-*]|\d+\.|☐)\s*", "", cell.strip())
            cell = re.sub(r"(?<!\*)\*[^*\n]+\*(?!\*)", "(quoted text)", cell)  # app text
            cell = cell.replace("**", "").replace("[", "").replace("]", "")
            for s in re.split(r'(?<=[.!?])["”’]?\s+', cell):
                if len(s.split()) >= 3:
                    out.append(s.strip())
    return out


def syllables(word):
    w = re.sub(r"[^a-z]", "", word.lower())
    if len(w) <= 3:
        return 1
    w = re.sub(r"(?:es|ed|e)$", "", w)
    return max(1, len(re.findall(r"[aeiouy]+", w)))


def word_count(t):
    return len(re.findall(r"[A-Za-z0-9][\w'’.-]*", t))


def page_type(path, fm):
    path = "/" + os.path.relpath(path).replace(os.sep, "/")
    title = fm.get("title", "")
    if re.match(r"SOP \d+:", title):
        return "sop", (700, 1300)
    if "/roles/" in path and "/sops/" in path:
        return "role", (400, 800)
    if path.startswith("/roles/"):
        return "role landing", (300, 550)
    if title.lower().endswith("best practices"):
        return "best", (0, 500)
    if path.endswith("overview.mdx"):
        return "overview", (0, 600)
    if title.startswith("What ") or title.startswith("How "):
        return "background", (0, 750)
    if "/sops/" in path:
        return "foundation", (0, 1600)
    return "guide", (150, 450)


def check(path):
    raw = open(path, encoding="utf-8").read()
    fm, body = frontmatter(raw)
    errors, warns = [], []
    kind, (lo, hi) = page_type(path, fm)
    text = prose(body)
    # App labels (**bold**), quoted app text (*italic*), and "quoted examples"
    # may use any word.
    no_labels = re.sub(r"\*\*[^*]+\*\*", "", text)
    no_labels = re.sub(r"\*[^*\n]+\*", "", no_labels)
    no_labels = re.sub(r'"[^"\n]*"|“[^”\n]*”', "", no_labels)

    for w in VAGUE:
        for m in re.finditer(r"(?<![\w-])" + re.escape(w) + r"(?![\w-])", no_labels, re.I):
            ctx = no_labels[max(0, m.start() - 40): m.end() + 40].replace("\n", " ")
            errors.append(f'vague word "{w}": …{ctx.strip()}…')
    # House vocabulary also applies to titles and component attributes.
    vocab_text = no_labels + "\n" + "\n".join(v for k, v in fm.items() if k != "keywords") + "\n" + "\n".join(
        re.findall(r'\b(?:by|helpers|owner|starts|done|who|where|need|why)="([^"]*)"', body))
    vocab_text = re.sub(r"\*\*[^*]+\*\*", "", vocab_text)
    for pat, use in VOCAB:
        for m in re.finditer(pat, vocab_text):
            errors.append(f'"{m.group(0)}": use {use}')

    sents = sentences(text)
    words = sum(len(s.split()) for s in sents) or 1
    syl = sum(syllables(w) for s in sents for w in re.findall(r"[A-Za-z]+", s))
    grade = 0.39 * words / max(1, len(sents)) + 11.8 * syl / words - 15.59
    for s in sents:
        n = len(s.split())
        if (re.search(r":\s", s) and s.count(",") >= 3) or s.count(",") >= 5:
            continue  # an inline list such as "Supplies: a, b, c, d"
        if n > 25:
            errors.append(f"{n}-word sentence: {s[:120]}")
        elif n > 20:
            warns.append(f"{n}-word sentence: {s[:120]}")
    passive = len(PASSIVE.findall(text))
    if sents and passive / len(sents) > 0.1:
        warns.append(f"passive voice in {passive} of {len(sents)} sentences; name who does it")

    wc = word_count(re.sub(r"<SopMeta.*?/>|<TaskMeta.*?/>", "", text, flags=re.S))
    if wc > hi:
        warns.append(f"{wc} words; budget for a {kind} page is {hi} or fewer")
    if wc < lo:
        warns.append(f"{wc} words; a {kind} page needs at least {lo}")

    # Structure
    heads = re.findall(r"^## (.+)$", body, re.M)
    if kind in ("sop", "role"):
        want = SOP_HEADINGS if kind == "sop" else ROLE_HEADINGS
        got = [h for h in heads if h in want]
        missing = [h for h in want if h not in heads and h not in OPTIONAL]
        if missing:
            errors.append("missing sections: " + ", ".join(missing))
        if got != [h for h in want if h in got]:
            errors.append("sections out of order; expected: " + " → ".join(want))
    if kind == "best":
        for h in ("Do this", "Avoid this"):
            if h not in heads:
                errors.append(f'missing section "{h}"')
    meta = re.search(r"<SopMeta(.*?)/>", body, re.S)
    if kind == "sop":
        if not meta:
            errors.append("no <SopMeta> header")
        else:
            for k in ("by", "owner", "wip", "time", "starts", "done"):
                if not re.search(rf'\b{k}="', meta.group(1)):
                    errors.append(f'SopMeta has no {k}=""')
    if meta and re.search(r'\brev="', meta.group(1)):
        errors.append('SopMeta has rev=""; remove it, the site shows "Last updated"')

    for block in re.findall(r"<Steps>(.*?)</Steps>", body, re.S):
        steps = re.findall(r"<Step\b(.*?)</Step>", block, re.S)
        if len(steps) > 7:
            errors.append(f"a Steps block has {len(steps)} steps; split it at 7 or fewer")
        for st in steps:
            title = re.search(r'title="([^"]*)"', st)
            name = title.group(1) if title else "?"
            kps = re.findall(r"<KeyPoint\b[^>]*>", st)
            if len(kps) > 3:
                errors.append(f'step "{name}" has {len(kps)} key points; 3 or fewer')
            for kp in kps:
                if 'why="' not in kp:
                    errors.append(f'step "{name}" has a key point with no why=""')
            types = [re.search(r'type="(\w+)"', kp).group(1) if 'type="' in kp else "" for kp in kps]
            if "safety" in types and types[0] != "safety":
                errors.append(f'step "{name}": the safety key point goes first')
            if kps and not re.search(r"\n\s*\n\s*<KeyPoint", st):
                errors.append(f'step "{name}": put a blank line before the first <KeyPoint> (MDX)')

    return kind, wc, round(grade, 1), errors, warns


def main(args):
    files = []
    for a in args:
        if os.path.isdir(a):
            for root, _, names in os.walk(a):
                if "node_modules" in root or "/." in root:
                    continue
                files += [os.path.join(root, n) for n in names if n.endswith((".md", ".mdx"))]
        else:
            files.append(a)
    total_err = 0
    for f in sorted(files):
        kind, wc, grade, errors, warns = check(f)
        total_err += len(errors)
        if not errors and not warns:
            print(f"OK    {f}  ({kind}, {wc} words, grade {grade})")
            continue
        print(f"{'FAIL' if errors else 'WARN'}  {f}  ({kind}, {wc} words, grade {grade})")
        for e in errors:
            print(f"  error: {e}")
        for w in warns:
            print(f"  warn:  {w}")
    print(f"\n{len(files)} files, {total_err} errors")
    return 1 if total_err else 0


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(2)
    sys.exit(main(sys.argv[1:]))
