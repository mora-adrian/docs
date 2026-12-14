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

<!-- 0.8.0 details are added below -->
