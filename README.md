# Kyro mobile app (`@kyro/mobile`)

The Kyro mobile app — a participation-first social network. M0 ships the
foundation only: navigation skeleton, theme system, typed API client, state
providers and the test/lint/typecheck tooling. No features ship in M0.

This is the mobile repository. The backend lives in a separate repository,
`kryo-server` (see ADR-002). The GitHub name is `devapus/kyro-mobile`
(confirmed by the founder 8 December 2026); this repository has not been
pushed anywhere yet — the merged history layers the verified M0 work on
top of the founder-pushed scaffold commits (`4f142c7`, `33c10d2`), never
rewriting them.

## Stack

| Piece                               | Version (pinned)                 | Notes                                                                                                                                                                                        |
| ----------------------------------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Expo SDK                            | **58.1.1** (`expo` pinned exact) | SDK 58 is the floor; upgrades above 58 are allowed when verified with `expo-doctor` as a discrete, recorded change (ADR-004). Working version stays 58.1.1 until a verified upgrade is made. |
| Expo Router                         | 58.0.34                          | File-based routing; entry point `expo-router/entry`. Tab navigation uses native tabs (`NativeTabs` from `expo-router/native-tabs`) — see ADR-004.                                            |
| React Native                        | 0.88.1                           | New Architecture enabled (`newArchEnabled` in `app.json`).                                                                                                                                   |
| React                               | 19.3.0                           |                                                                                                                                                                                              |
| TypeScript                          | 5.9.3                            | Strict, extending `@kyro/config/tsconfig.base`. The Expo template ships TS 6, but this repo pins TS 5.9.3 — upgrade deliberately, never by accident.                                         |
| TanStack Query                      | 5.108.6                          | Server state only.                                                                                                                                                                           |
| Zustand                             | 5.1.0                            | Local/UI state only (theme, session placeholder).                                                                                                                                            |
| React Hook Form + Zod               | 7.93.0 / 4.6.7                   | Forms use the shared schemas from `@kyro/validation`; `@hookform/resolvers` 7.0.12 bridges them.                                                                                             |
| NativeWind + Tailwind CSS           | 5.0.0-rc.0 / 4.1.12              | Styling standard from M0 (D-13 revised 8 December 2026). v2 design tokens wired into the Tailwind theme via `@theme` in `global.css`; the token file stays the source of truth.              |
| Jest + React Native Testing Library | 30.5.2 / 14.1.1                  | Preset `jest-expo` 58.0.16.                                                                                                                                                                  |
| ESLint / Prettier                   | 9.39.1 / 3.6.2                   | Flat config extending `@kyro/config/eslint`; formatting from `@kyro/config/prettier`.                                                                                                        |

Workspace packages used directly: `@kyro/types` (envelope/health
types), `@kyro/validation` (Zod schemas), `@kyro/contracts` (endpoint
catalogue), `@kyro/design-tokens` (dark-first + light themes), `@kyro/config`
(ESLint/Prettier/TS base config). The first three are **synced copies** of
the backend's packages — see "Keeping the shared packages in sync" below.

## Quickstart

Prerequisites: Node >= 22, pnpm >= 10.

```bash
pnpm install
cp .env.example .env        # EXPO_PUBLIC_API_URL only; defaults to http://localhost:3000
pnpm start                  # Expo dev server (scan the QR code in Expo Go)
pnpm android                # Start + open on Android
pnpm ios                    # Start + open on iOS (macOS only)
pnpm web                    # Start + open in the browser
```

### Environment

| Variable              | Default                 | Purpose                               |
| --------------------- | ----------------------- | ------------------------------------- |
| `EXPO_PUBLIC_API_URL` | `http://localhost:3000` | API origin the typed client talks to. |

On a physical device, `localhost` is the phone, not your machine — set
`EXPO_PUBLIC_API_URL` to your machine's LAN IP (e.g.
`EXPO_PUBLIC_API_URL=http://192.168.1.10:3000 pnpm start`).
`EXPO_PUBLIC_*` variables are inlined at build time, so restart the dev
server after changing them.

The API itself lives in `kryo-server` and is not required to build, test
or export this app: the client is verified against a mocked transport in
the Jest suite. To see the live health state on the Home tab, run the
backend locally (see its README) and point `EXPO_PUBLIC_API_URL` at it.

### Checks

```bash
pnpm test           # Jest + React Native Testing Library (27 tests)
pnpm typecheck      # tsc --noEmit, strict
pnpm lint           # ESLint flat config
pnpm format:check   # Prettier — every file must match
pnpm export         # expo export --platform web (static web build)
pnpm check-sync     # Drift check for the synced shared packages (local-only)
```

There is no Turbo in this repository: one app and source-only packages
with no build step give a task runner nothing to orchestrate, so plain
`pnpm` scripts run the checks directly. Recorded in ADR-008.

## Keeping the shared packages in sync

`packages/types`, `packages/validation` and `packages/contracts` are
**synced copies** of the same packages in `kryo-server`, which is the
source of truth (ADR-008, Accepted — OD-11, 8 December 2026: synced
copies + drift check is the standing arrangement, no shared workspace).
Do not edit them here.

Manual sync procedure:

1. Make the change in `kryo-server`'s `packages/<name>` (backend first).
2. From a checkout where both repositories sit side by side, copy the
   changed files over:
   ```bash
   cp -a ../kyro/packages/<name>/package.json packages/<name>/package.json
   cp -a ../kyro/packages/<name>/src/. packages/<name>/src/
   ```
   (The trailing `/.` matters: `cp -a <dir> <dir>` with an existing
   destination would nest a copy inside it. Copy `package.json` and
   `src/` only — the per-package README in this repository carries the
   "synced copy" warning and is not part of the comparison.)
3. Run `pnpm check-sync`. It must exit 0.
4. Commit the synced copy in the same change as the feature that needed it.

`scripts/check-shared-sync.sh` is **local-only**: it diffs against the
sibling `../kyro` checkout, which does not exist on GitHub. CI runs it
only when that checkout is present; on GitHub it is skipped.

## What is real vs scaffolding

**Real in M0:**

- Five-tab bottom navigation (Home, Discover, Create, Inbox, You) via
  Expo Router native tabs (`NativeTabs` from `expo-router/native-tabs`,
  verified against the installed expo-router 58.0.34). Create is the
  prominent tab (`prominent` on its trigger); that flag takes effect only
  on iOS 27+ — on Android and web Create renders as a regular tab with a
  filled `add-circle` glyph, and the native API offers no larger centre
  icon. See ADR-004 and the note in `app/(tabs)/_layout.tsx`.
- Theme system: dark-first tokens from `@kyro/design-tokens`, a working
  theme switch (Zustand store + `ThemeProvider`), verified by a test that
  asserts the rendered background changes.
- Typed API client (`src/services/api.ts`): `EXPO_PUBLIC_API_URL` base URL,
  `X-Request-Id` on every request, `{ data, meta }` envelope parsing, typed
  errors (`network` / `http` / `envelope`), retries only for idempotent GETs
  (max 2, exponential back-off). `getHealth()` is implemented; the Home tab
  shows the live health state with an error state and retry.
- Providers: TanStack Query + theme, mounted once in the root layout.
- React Hook Form + Zod wiring, proven by a test-only form (no shipped form).
- Jest, ESLint and TypeScript strict, all green (27 tests passing,
  including 2 for the NativeTabs layout).
  `pnpm export` succeeds and bundles all five tabs plus the not-found
  route, proving the Metro workspace config resolves the shared packages.

**Scaffolding (labelled as such in the app):**

- All five tabs render their route name and the text "Scaffolding — not
  implemented (M1/M2/M3)". No posts, users, Loops or content are faked
  anywhere.
- Create opens a menu listing only enabled capabilities — none are enabled
  in M0. Post / Loop / Space are shown as explicitly disabled rows with the
  milestone that enables each.
- The session store has a single legal state, `signed-out`. There is no user
  and no fake demo account.
- App icon / splash / favicon / adaptive icon are the v2 gradient
  chevron production assets (identity v2, applied 8 December 2026,
  OD-01). Size rules: symbol 16 px favicon-class only, 32 px first
  reliable, 48 px clean.

## Layout

```text
./
├── app/                  # Expo Router routes (thin: compose features)
│   ├── (tabs)/           # Home, Discover, Create, Inbox, You
│   ├── _layout.tsx       # Root layout: providers + stack + splash
│   └── +not-found.tsx
├── src/
│   ├── components/       # ScaffoldScreen, ThemeToggle
│   ├── hooks/            # useApiHealth
│   ├── providers/        # AppProviders (Query + theme)
│   ├── services/         # api.ts (typed client)
│   ├── store/            # themeStore, sessionStore (Zustand)
│   └── theme/            # ThemeProvider (consumes @kyro/design-tokens)
├── packages/
│   ├── config/           # Shared ESLint/Prettier/TS config (owned here)
│   ├── design-tokens/    # Design tokens (owned here; mobile-only)
│   ├── types/            # Synced copy of kryo-server packages/types
│   ├── validation/       # Synced copy of kryo-server packages/validation
│   └── contracts/        # Synced copy of kryo-server packages/contracts
├── scripts/
│   └── check-shared-sync.sh   # Local-only drift check (see above)
├── docs/DECISIONS/       # ADRs — ADR-002, ADR-005, ADR-007, ADR-008
├── assets/images/        # v2 gradient chevron assets (icon, splash, favicon, adaptive icon, symbol)
├── app.json              # Expo config (SDK 58, scheme `kyro`)
├── global.css            # Tailwind v4 + NativeWind stylesheet; v2 tokens via `@theme`
├── postcss.config.mjs    # Tailwind PostCSS plugin (web builds)
├── metro.config.js       # Workspace Metro config (watchFolders + nodeModulesPaths) + NativeWind wrapper
├── jest.config.js / jest.setup.js
├── eslint.config.mjs / prettier.config.mjs
└── tsconfig.json         # Extends @kyro/config/tsconfig.base, strict
```

`metro.config.js` exists for one reason: the app lives in a pnpm workspace
and the shared `@kyro/*` packages live in `packages/`, linked by workspace
symlinks. Metro only watches the project root by default; `watchFolders`
(workspace root) and `nodeModulesPaths` (workspace `node_modules`) let it
resolve the workspace symlinks and hot-reload shared-package changes. The
app is at the repository root, so the workspace root is the project root
itself (see the split note in the file). The same file also wraps the
config with `withNativewind`, which wires `global.css` (Tailwind v4 +
NativeWind, D-13 revised) into Metro's transformer.

## Decisions

`docs/DECISIONS/` holds the architecture decision records. The ones that
shape this repository:

- **ADR-002** (Accepted) — `kryo-server` is backend-only; mobile lives
  here. GitHub name `devapus/kyro-mobile`, confirmed by the founder
  8 December 2026.
- **ADR-004** (Accepted, amended 8 December 2026) — Expo SDK 58 and
  above: 58 is the floor, upgrades allowed when verified with
  `expo-doctor`. Tab navigation uses NativeTabs; the prominent-centre
  Create limitation is recorded there.
- **ADR-005** (Provisional) — Jest for mobile tests (Vitest for the API).
  Note: its "run `pnpm test` at the root (Turbo…)" line describes the old
  monorepo; in this repository `pnpm test` runs Jest directly.
- **ADR-007** (Proposed) — Deferred decisions (WebSocket library, S3 and
  email providers, production hosting) with their due milestones.
- **ADR-008** (Accepted — OD-11, 8 December 2026) — Shared-package home:
  synced copies + drift check is the standing arrangement; each platform
  has its own repository, no shared workspace.

## What remains for M1

Per the implementation plan §6.4: register/login (first real form, reusing
the RHF + Zod wiring), profile view/edit, follow/unfollow, post composer,
Home feed (For You + Following), post detail + comments, reactions, basic
search, notifications list, report/block. Tokens move to Expo SecureStore
when the session arrives; the API client gains typed wrappers per endpoint
as the contracts catalogue grows.
