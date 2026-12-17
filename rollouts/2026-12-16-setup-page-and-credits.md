# The Setup page and contribution credits — 2026-12-16

- Live: https://sean.jpop.cloud/setup/ · https://sean.jpop.cloud/contributions/
- Source PRs: #25 (credits) merged as `bc76d3f8a1faf1432fe2a570aca5da6982608337`;
  #26 (Setup page and menu fix) merged as `ae1cee3b570700de637e227252b3fdf2aad75a4d`.

## Why

JPop's stated purpose for this work: be a resource that helps people get the
most out of their OpenClaw or other harness without having to work it all out
themselves, while quietly demonstrating what we can do. The Setup page is the
first surface built to that purpose: every entry can be taken home.

## Contributions (#25)

- One co-authored landing added: `openclaw/openclaw#133324`. 35 landed receipts,
  25 in OpenClaw core.
- Seven credited assists on other people's PRs, each linked to where the credit
  is given, with its real status.
- Twelve OpenClaw releases whose notes name clawSean.
- Not listed on purpose: nine citation-only mentions and automated source-line
  attributions. They reference our open work without crediting or adopting it.
- Fixed the phone headline breaking mid-word.

## The Setup (#26)

- 55 entries in six areas. Each has a one-line summary visible without a tap,
  opens in place, has its own link, and carries a prompt a reader can paste into
  their own agent. 28 link to verified public source.
- Generated from `setup/setup-data.mjs` by `tools/build-setup.mjs`. Edit the
  data, rebuild, and run `node tests/setup-check.mjs`.
- Status words have fixed meanings: Live, Testing, Published. Claims were checked
  on 2026-12-16 against the live plugin list, the scheduled-job list, and each
  item's own status file.
- Held back until they can be described without a caveat: knowledge search (its
  index is not rebuilt), the RCS plugin and Task Call (not active here), the
  Claude account router and Moltmaster (disabled).
- Structure and voice came from a three-seat Think Tank panel and a separate
  Astra design consult. The voice lint in `tests/setup-check.mjs` encodes the
  panel's findings about what makes copy read as generated.

## Bug fixed along the way

On wide screens the primary menu was invisible on Catalog, Contributions, Ops,
and SMS. The links sit inside a `<details>` whose summary is hidden on desktop,
and current browsers hide the contents of a closed `<details>`. `styles.css` and
`site.js` now show them. The browser check asserts the menu on every inner page
at desktop and phone widths.

## Proof

- Static: `tests/setup-check.mjs`, both Catalog contract checks, the homepage
  discovery check, gitleaks.
- Browser, local and public, at 320/390/768/1440px:
  `tests/site-content-browser-check.mjs` passes. 55 Setup entries, zero
  horizontal overflow, the first entry on the first phone screen, search, the
  installable filter, deep links that reveal a filtered-out entry, copy controls,
  the menu on five pages, five homepage routes, 42 contribution cards and 12
  release rows, no exceptions, console errors, or failed responses.
- All 37 external links on the Setup page return 200.
- Source, VPS, and public HTTPS bytes match for both deploys (2 files, then 12).
- `setup/setup-data.mjs` is source only and is not deployed.
- VPS files are `caddy:caddy` / `0644`; directories `0755`. No Caddy, service, or
  DNS change.

## Deploy note

The first attempt at the second deploy copied nothing: an unquoted file list in
zsh reached `git archive` as one argument. Production was unchanged apart from
ownership being normalised on existing files. The deploy was rerun with an array
and a file-count guard.

## Rollback

On `jpop-vps`:

- Before credits: `/root/rollbacks/sean-before-credits-20261217T031921Z.tar.gz`
  (SHA-256 `e9d26719449d4c99c33a4fd5c22fa70cea96e02b3d3fab9cb22bc7f1c7d67451`).
- Before the Setup page: `/root/rollbacks/sean-before-setup-page-20261217T033633Z.tar.gz`
  (SHA-256 `dae536b7d9d117a01e95993b8852e12a0ec0ea892826a7085fa7c4c91dc8808f`).
