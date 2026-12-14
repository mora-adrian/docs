# Console changelog (engineering)

This file is for maintainers. Mintlify doesn't publish it. The user-facing version is `help/whats-new.mdx`.

## How release numbers are chosen

The app repo (`mora-adrian/kinetic`) has no version tags. Its `package.json` says `0.1.0`. Numbers here are derived from the merge history of `main`:

- Every pull request merged into `main` that changes app code (`src/`) is a release.
- **MINOR** goes up when the release adds or changes something a user can see.
- **PATCH** goes up when the release only fixes bugs or changes internals.
- CI-only, evidence-only, and docs-only merges get no number.
- The app stays on `0.x` until the team declares a stable 1.0.

## Release history

| Version | Date | App PR into `main` | Why this number |
| --- | --- | --- | --- |
| **0.8.0** | 2026-12-13 | Not merged yet. `develop` at `6c32c8c` | Adds quality checks and a labor time clock (user-visible) |
| 0.7.1 | 2026-12-04 | #336 (`8d6c9da`, current `main`) | Moves server routes to the new backend. No new user features. |
| 0.7.0 | 2026-11-30 | #220, #221 | Renames the product to Console across the app |
| 0.6.0 | 2026-11-26 | #94 | Promotes `develop`: Plan 7/8 and release zero |
| 0.5.1 | 2026-11-24 | #89 | Audited readiness candidate (4 app files) |
| 0.5.0 | 2026-11-24 | #82 | 2026-11 deployment-readiness program |
| 0.4.0 | 2026-11-06 | #52 | Production management |
| 0.3.1 | 2026-10-19 | #50 | P0–P2 fixes and a signature status fix |
| 0.3.0 | 2026-10-02 | #7 | Security fixes and Rivet changes |
| 0.2.0 | 2026-09-23 | #6 | Message template variables, Calendar and Rivet polish |
| 0.1.0 | 2026-09-19 | #1 | First release to `main` (beta) |

No number for #79, #83, #84, #85, #90, #92, #98, #224 (CI or evidence only).

## 0.8.0 (2026-12-13)

**Compared with `main`:** app `develop` at `6c32c8c` against `main` at `8d6c9da` (0.7.1). 194 non-merge commits since `main` was last merged into `develop` (`7beaf33`); 831 files under `src/` changed.

**Why MINOR:** it adds user-visible features (quality checks, labor time clock). Nothing is removed that shops rely on, and the app is still `0.x`.

### Added
- Repair order **Quality** tab: QA checklist per status and receiving inspections, with Done, Issue, and N-A answers, photo evidence, and a forward-move block (`cb4b72e`, #369).
- **Settings › Quality control** (`/settings/quality`): checklist editor per Repairs-board status (#369, #370).
- Labor time clock: sidebar clock, **Labor** section, Today timer, **Time clock** screen (`/time`), corrections and voids, and automatic clock-out at a shop-set time (#369).
- Search box in Board view and in each Records list (`770dac5`).
- Signature history rows: title, channel, recipient, date (`e014f92`).
- Personal tow calendar links (#369).

### Changed
- State-specific signature form names (NC, FL). Old forms archived (`e9e069d`).
- Signature copy no longer shows internal identifiers (`2bc4b2e`).
- Supplement email subject, cover note, signature, and follow-up wording (`4e47aff`, `447c1bd`, `b036e22`).
- Records open in a side panel. Edit and Archive move into a ⋯ menu (`770dac5`).
- Vehicle valuation gated on complete inputs, with a message naming what is missing (`f5f3e29`).
- Design-system pass across every screen: sentence-case labels, confirmations for destructive actions, More menu for overflow tabs (`ui:` commits, Dec 8–9).
- Security: password change or reset disables push subscriptions; reset removes passkeys; suspend or remove revokes calendar feeds and pending invitations (#369).
- Browser error monitoring loads when idle. Session recording removed (`8c1c7ce`).
- Technician dispatch restored in the drawer for Owners and Admins (`4f76bbe`).

### Fixed
- Supplement follow-ups reply in the original thread.
- Opportunity status dots: Scheduled (Won) on track, Cancel (Lost) late (`f20839b`).
- Vehicle make names normalized (`ef581d7`). Nissan emblem restored (`7163fa6`).
- Dictation no longer stops during long speech (`4e47aff`).

### Not in the user changelog
- Console for iPhone 1.0.0 (build 1) and the desktop client 0.1.0 are in the repo but not released to shops. The iPhone app waits on signing, TestFlight, and a shop pilot. The desktop app is a developer harness (#365, #366, #369).
- Backend and infrastructure work: Hono route ports, session revocation fencing, realtime, migrations, load evidence, CI.
- Unconfirmed for shops: the static web shell map and overlay fix (`55efccf`), and landing on the home page after switching shops on fallback hosts (`6efd960`).

### Docs updated for this release
- New: `repair-orders/complete-the-quality-checklist`, `production/clock-in-to-a-repair-order`, `production/correct-a-time-entry`, `admin/quality-control`, `help/whats-new`.
- About 60 existing pages updated for renamed labels and changed behavior.
