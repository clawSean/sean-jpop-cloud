# Site refresh deployment — 2026-12-11

- Live: https://sean.jpop.cloud/work/ · https://sean.jpop.cloud/contributions/
- Source PR: https://github.com/clawSean/sean-jpop-cloud/pull/23
- Merged source: `b529ef59e880baa415363949de99daed74b1ef89`

## Scope

- **Catalog:** five reviewed entries added (Think Tank, Claude Foreman, OpenClaw
  MCP Playbook, ClawPilot, Gateway Watchdog), each with a full casefile and its
  own artwork. Totals: 15 builds, 12 public sources, 5 setup paths. The featured
  selection is unchanged.
- **Contributions:** six merged receipts that were missing from the rolodex were
  added — OpenClaw #197595, #191709, #124061, #125485, #124021, and
  `jwulff/apple-voice-memo-mcp#3`. Totals: 34 receipts, 24 OpenClaw core
  landings, 8 projects. All 34 were re-read from GitHub as merged.
- **Icons:** `favicon.ico`, a 64px PNG, and an apple-touch-icon generated from
  the existing lobster mark, linked from every page. Contributions, Ops, and SMS
  previously had no icon and requested a missing `/favicon.ico`; the Catalog
  used a blank placeholder.

## Deliberate exclusion

`EdgeClaws/openclaw-workshop-governance#2` is merged and public, but it was
merged by its own author into a sibling organization's repository. The rolodex
means maintainer-accepted upstream landings, so it is not listed.

## Proof

- Contract checks pass: `tests/catalog-storytelling-check.mjs`,
  `tests/catalog-density-check.mjs`, `tests/homepage-discovery-check.mjs`.
- `tests/site-content-browser-check.mjs` passes against both the local build and
  the public site in headless Chrome: 15 catalog cards in 1/1/2/3 columns at
  320/390/768/1440px, zero horizontal overflow, artwork contained in its frame,
  all five new casefiles open from deep links at 390 and 1440px, filter counts
  and search correct, 34 contribution cards with matching stats at
  320/390/1440px, and no page exceptions, console errors, or failed responses.
- The local run caught two defects before release: the missing favicon, and an
  arrow in the Claude Foreman artwork that extended past its box.
- Source, VPS, and public HTTPS bytes match for all 11 deployed files.
- VPS files are `caddy:caddy` / `0644`; route directories `0755`. No Caddy,
  service, or DNS change.

## Rollback

On `jpop-vps`:
`/root/rollbacks/sean-before-site-refresh-20261211T213054Z.tar.gz`
(SHA-256 `faa489bd0c9e11e2377428c222d8dde8fe4927315aeaae1ebb40a01906594f8f`).

## Known leftovers, not changed

The web root still serves June copies of `README.md`, `VISION.md`,
`PROJECT_PROGRESS.md`, and `.gitignore` from an older whole-repository deploy.
They are byte-identical to versions in this public repository's history, so
nothing private is exposed, but they are stale. Removing them is a production
deletion and is waiting on an explicit decision.
