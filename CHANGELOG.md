# Console changelog (engineering)

This file is for maintainers. Mintlify doesn't publish it. The user-facing version is `help/whats-new.mdx`.

## How release numbers are chosen

The app repo (`mora-adrian/kinetic`) has no version tags. Its `package.json` says `0.1.0`, which is a placeholder. Numbers here come from the git history, using `MAJOR.MINOR.PATCH`:

- **MAJOR** marks a new generation of the app: a rebuild that breaks the data model, the API, or how the app is built and served. Console has had three.
- **MINOR** goes up when a release adds or changes something a user can see.
- **PATCH** goes up when a release only fixes bugs or changes internals.
- **What counts as a release:**
  - From 3.0.0 on, production deploys straight from `develop`. Each production deploy is a release. The app repo records each one in `docs/operations/runbook.md` (release records) or the Flux ledger.
  - Before 3.0.0, a pull request merged into `main` that changed app code (`src/`) was a release.
  - CI-only, evidence-only, and docs-only changes never get a number.
- Commits on `develop` that are not deployed yet are listed under **Unreleased**. They get a number when they deploy.

### The three generations

| Generation | Started | What changed | Evidence in the app repo |
| --- | --- | --- | --- |
| **3.x** | 2026-12-14 (production cutover) | API-first: a standalone Hono API behind a versioned OpenAPI contract (`ops/openapi.v1.json`, `/v1/*`). A Vite and TanStack Router web shell replaces the Next.js pages. One monorepo holds the web app, the API, and the iPhone and desktop clients (`clients/`). | #277 (web shell), #302 (screens ported), #303 (standalone API worker), #365 and #366 (clients moved in) |
| **2.x** | 2026-08-09 | Multi-tenant rebuild. A HoldCo → Brand → Location model with access grants replaced the single shop key. The database moved from SQLite to Postgres, and the old data model was deleted. | `5a40537` (waves into `main`), `00b8a9e` (Postgres foundation), `daab775` (`brand_id`/`location_id` on every tenant table), `574da36` (shops renamed to locations), `82bcbbd` (legacy deletion) |
| **1.x** | 2026-06-21 | First version: a single-shop Next.js app, with every record keyed by `shop_id`. | `f5c9e6d` (first commit) |

Before September 19, changes went straight to `main` with no pull requests. So 1.x and 2.0 have no finer numbers.

## Release history

| Version | Date | What shipped | Why this number |
| --- | --- | --- | --- |
| Unreleased | — | `develop` at `c3fefb5`, no app changes past 3.3.0 | — |
| **3.3.0** | 2026-12-15 (PM) | Production deploy of `develop` `b5e6b8e` | Renames and rearranges controls people use every day: the sidebar clock menu, the **N/A** answer, and where **Move to** appears (user-visible) |
| **3.2.0** | 2026-12-15 | Production deploy of `develop` `404af90` | Adds **Move to** on the **Quality** tab and the **Status** picker (user-visible) |
| **3.1.0** | 2026-12-14 | Production deploy of `develop` `d5145b1` | Adds multi-job clocking and quality gate controls (user-visible) |
| **3.0.0** | 2026-12-14 (01:24 UTC; 8:24 PM on December 13, US Eastern) | Production cutover to `develop` `6c32c8c` | New generation (API-first, TanStack, monorepo). Also adds quality checks and a labor time clock. |
| 2.7.1 | 2026-12-04 | #336 (`8d6c9da`, current `main`) | Ports server routes to the new API. Ships 3.x groundwork, unused by shops. No new user features. |
| 2.7.0 | 2026-11-30 | #220, #221 | Renames the product to Console across the app |
| 2.6.0 | 2026-11-26 | #94 | Promotes `develop`: Plan 7/8 and release zero |
| 2.5.1 | 2026-11-24 | #89 | Audited readiness candidate (4 app files) |
| 2.5.0 | 2026-11-24 | #82 | 2026-11 deployment-readiness program |
| 2.4.0 | 2026-11-06 | #52 | Production management |
| 2.3.1 | 2026-10-19 | #50 | P0–P2 fixes and a signature status fix |
| 2.3.0 | 2026-10-02 | #7 | Security fixes and Rivet changes |
| 2.2.0 | 2026-09-23 | #6 | Message template variables, Calendar and Rivet polish |
| 2.1.0 | 2026-09-19 | #1 | First release to `main` through a pull request (beta) |
| 2.0.0 | 2026-08-09 to 08-14 | None (pushed to `main`) | Multi-tenant rebuild on Postgres |
| 1.0.0 | 2026-06-21 | None (first commit) | Single-shop Next.js app |

No number for #79, #83, #84, #85, #90, #92, #98, #224 (CI or evidence only).

## Unreleased

**Compared with 3.3.0:** app `develop` at `c3fefb5` against the deployed `b5e6b8e`. Only a runbook release record (`c3fefb5`). No app changes.

## 3.3.0 (2026-12-15, afternoon)

**Deployed:** `develop` at `b5e6b8e`, the next production deploy after 3.2.0 (`404af90`). Recorded in the app's runbook as "Release record — 2026-12-15 PM". No database migrations. Only the web shell was redeployed.

**Why MINOR, not PATCH:** the commit is labeled a fix, but people see renamed and moved controls. A button they were trained on, **Clock out of everything**, now reads **Clock out all** in the sidebar clock menu. The numbering rule counts any change a user can see.

### Changed
- The sidebar clock menu is rebuilt. It has an **On the clock** title with a job count, a **Time clock** link, and each job with **Since** and its start time. With several jobs running, the footer has **Add job…** and **Clock out all** (it was **Clock out of everything**). With one job, it has **Clock in to another job…**. The **Time clock** screen still says **Clock out of everything** (`630622c`).
- The quality answer **N-A** now reads **N/A** (`630622c`).
- **Move to** and its message now sit under the last check of the current status, not at the top of the **Quality** tab (`630622c`).

### Not in the user changelog
- Runbook redaction of a scan capture (`b5e6b8e`) and the 3.2.0 release record (`020b993`).

### Docs updated for this release
- [Clock in to a repair order](/production/clock-in-to-a-repair-order), [Close out the day](/workflows/end-of-day), and [Work several cars in one shift](/workflows/technician-shift) use the new clock menu labels.
- Every quality page uses **N/A**. [Move a repair order after QC is complete](/repair-orders/move-after-quality-checks) says where **Move to** appears.

## 3.2.0 (2026-12-15)

**Deployed:** `develop` at `404af90`, the next production deploy after 3.1.0 (`d5145b1`). Recorded in the app's runbook as "Release record — 2026-12-15 candidate 404af90c2". No database migrations.

**Why MINOR:** it adds user-visible features. Nothing that shops rely on is removed.

### Added
- **Move to {next status}** on the **Quality** tab once the status's checks are settled, with **Choose a different phase** for a later status. The quality gate still applies, and the move has the timed **Undo** (`c16adbe`).
- The **Status** line in the full-screen repair order is now a picker. It moves the repair order at once, with the timed **Undo**. The quality gate still refuses a forward move with open checks (`82dfcf9`).

### Changed
- **Start with the standard checklist** now seeds the QA audit sheet a shop runs in production, in board order. Some checks start with **Photo** on (`9037306`).
- Design scale retune: control sizes and softer corners across the app (`66a86f6`, merged in `ba6dddb`).

### Fixed
- Switches keep their shape in Safari and Firefox (`64bd665`).
- On Android web, the camera stays available in the quality photo picker (`944a8c4`).

### Not in the user changelog
- iPhone client signing and background upload fixes (`0ed76ec`, `b2cfa8a`). The iPhone app is not released to shops.
- Threat model, runbook, and Flux ledger documents (`9d6393c`, `8aaf7ae`, `1ea2992`, `33f2fe3`, `63fad02`).
- Quality tab code split into smaller files (`1eea662`) and a CI scan fingerprint (`404af90`).

## 3.1.0 (2026-12-14)

**Deployed:** `develop` at `d5145b1`, the next production deploy after 3.0.0 (`6c32c8c`). Recorded in the app's runbook as "Release record — 2026-12-14". Database migrations `0151_quality_gate_controls` and `0152_labor_multi_open`.

**Why MINOR:** it adds user-visible features. Nothing that shops rely on is removed.

### Added
- **Multi-job clocking.** A technician can be on the clock on several repair orders at once, one open entry per repair order. The **Clock in** window picks several at once (up to 20) and shows **Clock in to N jobs** (`acc8ae5`).
- **Clock out of everything** in the sidebar clock and on the **Time clock** screen. **Clock out** on one job leaves the others running (`acc8ae5`).
- **Require QC completion** switch in **Settings › Quality control** (`quality_gate_enforced`, default on). Off lets a forward move through and gives the repair order's technician a **Complete QC items for …** task (`acc8ae5`).
- **N/A for this repair** switch per status on the **Quality** tab, for Owners and Admins (`qc_phase_exemptions`) (`acc8ae5`).

### Changed
- The **Clock in** window's rows show the make logo, client, vehicle, and **Planner:**. Search also matches the car (`acc8ae5`).
- Clocking in no longer closes your other open entry (the old **switched** close reason is kept only on old entries) (`acc8ae5`).
- Quality photo evidence uploads go through the repair order's normal file upload, into **Files** (`acc8ae5`, `4e89e4e`).

### Docs updated for this release
- New: `repair-orders/skip-quality-checks`, `admin/quality-gate`.
- Updated: clock-in, time entry, quality checklist, quality settings, glossary, roles.
- New workflows (scenarios the app already supports): `tow-in-arrival`, `status-update`, `unreachable-client`, `quality-issue`, `client-takes-car-elsewhere`, `morning-production-meeting`, `technician-shift`, `cover-an-absence`, `new-team-member`.
- Audit fixes: **Save capacity**, Today badges, Open Shop rule, held texts, Oversight's **Manage** menu, target-date signal bars.
- Site theme now uses the app's tokens (colors, surfaces, radii, no monospace face).

## 3.0.0 (2026-12-14)

**Deployed:** full production cutover from `develop` at `6c32c8c` at 2026-12-14 01:24 UTC (Flux ledger, "Production Full Flux Activation"). The old Next.js workers stay as a rollback until the 7-day soak ends.

**Compared with `main`:** app `develop` at `6c32c8c` against `main` at `8d6c9da` (2.7.1). 194 non-merge commits since `main` was last merged into `develop` (`7beaf33`); 831 files under `src/` changed.

**Why MAJOR:** `develop` is the first build with the complete 3.x architecture: a versioned `/v1` API contract, a standalone Hono API, the TanStack web shell, and the native clients in one monorepo. The user-visible features (quality checks, labor time clock) would only have been a MINOR bump on their own.

**After the cutover:** sign-in and every screen are served by the Vite and TanStack web app, with no Next.js pages. Next.js stays in `package.json` until the soak ends and ticket M2-9 deletes it. The screens are the same, because both builds render `src/features`.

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
