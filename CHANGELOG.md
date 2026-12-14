# Console changelog (engineering)

This file is for maintainers. Mintlify doesn't publish it. The user-facing version is `help/whats-new.mdx`.

## How release numbers are chosen

The app repo (`mora-adrian/kinetic`) has no version tags. Its `package.json` says `0.1.0`, which is a placeholder. Numbers here come from the git history, using `MAJOR.MINOR.PATCH`:

- **MAJOR** marks a new generation of the app: a rebuild that breaks the data model, the API, or how the app is built and served. Console has had three.
- **MINOR** goes up when a release adds or changes something a user can see.
- **PATCH** goes up when a release only fixes bugs or changes internals.
- Every pull request merged into `main` that changes app code (`src/`) is a release. CI-only, evidence-only, and docs-only merges get no number.

### The three generations

| Generation | Started | What changed | Evidence in the app repo |
| --- | --- | --- | --- |
| **3.x** | 2026-12 (`develop`) | API-first: a standalone Hono API behind a versioned OpenAPI contract (`ops/openapi.v1.json`, `/v1/*`). A Vite and TanStack Router web shell replaces the Next.js pages. One monorepo holds the web app, the API, and the iPhone and desktop clients (`clients/`). | #277 (web shell), #302 (screens ported), #303 (standalone API worker), #365 and #366 (clients moved in) |
| **2.x** | 2026-08-09 | Multi-tenant rebuild. A HoldCo → Brand → Location model with access grants replaced the single shop key. The database moved from SQLite to Postgres, and the old data model was deleted. | `5a40537` (waves into `main`), `00b8a9e` (Postgres foundation), `daab775` (`brand_id`/`location_id` on every tenant table), `574da36` (shops renamed to locations), `82bcbbd` (legacy deletion) |
| **1.x** | 2026-06-21 | First version: a single-shop Next.js app, with every record keyed by `shop_id`. | `f5c9e6d` (first commit) |

Before September 19, changes went straight to `main` with no pull requests. So 1.x and 2.0 have no finer numbers.

## Release history

| Version | Date | App PR into `main` | Why this number |
| --- | --- | --- | --- |
| **3.0.0** | 2026-12-13 | Not merged yet. `develop` at `6c32c8c` | New generation (API-first, TanStack, monorepo). Also adds quality checks and a labor time clock. |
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

## 3.0.0 (2026-12-13)

**Compared with `main`:** app `develop` at `6c32c8c` against `main` at `8d6c9da` (2.7.1). 194 non-merge commits since `main` was last merged into `develop` (`7beaf33`); 831 files under `src/` changed.

**Why MAJOR:** `develop` is the first build with the complete 3.x architecture: a versioned `/v1` API contract, a standalone Hono API, the TanStack web shell, and the native clients in one monorepo. The user-visible features (quality checks, labor time clock) would only have been a MINOR bump on their own.

**Not finished yet:** the production cutover (Flux ticket M2-9) is still in progress. Until it lands, production keeps serving the Next.js/OpenNext build, and Next.js is still in `package.json`. The screens shops see are the same in both, because both render `src/features`.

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
