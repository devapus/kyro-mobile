# ADR-008 — Shared-package home: synced copies + drift check (provisional)

**Status:** Provisional
**Date:** 8 December 2026
**Decides:** Implementation plan decision D-01 (follow-on) — where the shared
packages live after the repository split.
**Related:** ADR-002 (repository scope: `kryo-server` is backend-only).

## Context

ADR-002 split the M0 monorepo into two repositories: `kryo-server`
(backend-only) and this repository, `kyro-mobile`. Three shared packages
were used by both sides:

- `@kyro/types` — wire types for the API envelope and health responses.
- `@kyro/validation` — Zod schemas shared by client forms and server
  request validation.
- `@kyro/contracts` — the endpoint catalogue, the single source of truth
  for which endpoints exist.

A fourth package, `@kyro/design-tokens`, is consumed only by the mobile
app, so it moved here outright and is owned by this repository — it is not
part of this decision. `@kyro/config` (ESLint/Prettier/TypeScript base) is
likewise owned by this repository; the backend carries its own copy.

The split creates a real problem: the two repositories must agree on the
wire contract, but neither can import from the other. The choice has to be
made now, before the first push, because it determines the sync discipline
every later change follows.

## Decision

**Short term (now, M0): synced copies + a drift check.**

- `kryo-server` is the source of truth for `@kyro/types`,
  `@kyro/validation` and `@kyro/contracts`. The backend owns the API
  contracts; a change to the wire contract starts there.
- This repository carries its own copies of the three packages under
  `packages/types`, `packages/validation` and `packages/contracts`. Each
  copy carries a prominent header in its README stating it is a synced
  copy that must not be edited directly.
- `scripts/check-shared-sync.sh` diffs each copy's `package.json` and
  `src/` against the sibling `../kyro` checkout and fails loudly
  (non-zero exit) on any difference. It is a local-only check: the sibling
  checkout exists on a developer machine, not on GitHub, so CI runs it
  only when the sibling is present and the script skips cleanly when it
  is absent.
- Sync procedure (documented in the README): edit the backend package,
  copy `package.json` and `src/` into this repository, run
  `pnpm check-sync`.

**Long term: explicitly undecided.** The durable answer — published
packages (e.g. versioned `@kyro/*` packages consumed from a registry) or a
third shared-packages repository — is revisited when this repository is
created on GitHub. It must never be decided silently by letting the copies
drift or by one side quietly becoming the de facto home.

## Why copies + a drift check, and not the alternatives now

- **Publishing packages now** would require a registry, versioning and
  release discipline before either repository has been pushed once. That
  is real infrastructure for a problem that currently has three small,
  source-only packages and one consumer each.
- **A third shared-packages repository now** has the same cost, plus a
  third clone and a third CI pipeline, for the same three packages.
- **No sync discipline (free copies)** is how the two repositories
  silently disagree about the wire contract and ship a client the server
  rejects. The drift check exists precisely to make that failure loud
  instead of silent.

## Alternatives considered

- **Published packages from the start:** rejected for now — premature
  infrastructure; revisited at the GitHub-creation point (see above).
- **Shared-packages repository from the start:** rejected for now — same
  reasoning; a third repository before the second one exists is the wrong
  order.
- **Backend as a git submodule / subtree in this repository:** rejected —
  it couples the mobile checkout to the backend's history and makes the
  "which side owns what" question harder to answer, not easier.

## Consequences

- Every wire-contract change is a two-step change: backend first, then
  sync here. A PR that changes the contract in only one repository is
  incomplete by definition.
- The drift check is the enforcement. It runs locally (`pnpm check-sync`)
  and in CI only when the sibling checkout exists; on GitHub it is
  skipped, so a contract change that is not synced can still land — the
  human discipline (sync in the same change, run the check locally) is
  what closes that gap until the long-term home is decided.
- The per-package READMEs are excluded from the drift comparison, so the
  "do not edit" warning itself can never trip the check.
- The GitHub repository name `devapus/kyro-mobile` is **provisional**
  until the founder confirms it (ADR-002). Nothing in this ADR creates
  that repository or assumes the name is final.
- This ADR stays Provisional until the long-term home is decided. When it
  is, this ADR is superseded by a new ADR that names the home, the
  migration path for the copies, and the date the copies are deleted —
  not by silently editing this file's status.

## No Turbo in this repository

Recorded here because it is a consequence of the split, not a separate
decision: the monorepo ran checks through Turbo (`turbo run typecheck`,
etc.). This repository has one app and source-only packages with no build
step, so Turbo's task graph adds nothing — plain `pnpm` scripts
(`typecheck`, `lint`, `test`, `format:check`, `export`) run the same
checks directly. If a build step or a second app ever lands here, revisit
whether a task runner earns its place; do not add one speculatively.
