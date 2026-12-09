# ADR-004 — Expo SDK 58 and above

**Status:** Accepted (amended 8 December 2026 — see addendum)

> **Note (8 December 2026, repository split):** this decision belongs to
> the mobile repository. It was carried over from `kryo-server`, where the
> original record (titled "Expo SDK 58.1.1") is kept as the M0 scaffold
> record; future SDK bumps are recorded here, not there.
>
> **Date:** 8 December 2026
> **Decides:** Implementation plan decision D-04 — Expo SDK version.

## Context

The specification says "Expo SDK using the current stable compatible release" (Part 12.1) without a number. The SDK version pins every native dependency in the mobile app (Expo Router, React Native, Reanimated, Jest preset), so it must be recorded exactly and bumped deliberately, never by accident.

## Decision

**Expo SDK 58.1.1** (`expo` pinned exact in `package.json`). Pinned companion versions, as installed at scaffold time (8 December 2026):

| Package                          | Version |
| -------------------------------- | ------- |
| `expo`                           | 58.1.1  |
| `expo-router`                    | 58.0.34 |
| `react-native`                   | 0.88.1  |
| `react` / `react-dom`            | 19.3.0  |
| `expo-constants`                 | 58.0.16 |
| `expo-linking`                   | 58.0.17 |
| `expo-splash-screen`             | 58.0.15 |
| `expo-status-bar`                | 58.0.5  |
| `expo-web-browser`               | 58.1.0  |
| `@expo/vector-icons`             | 15.1.1  |
| `babel-preset-expo`              | 58.0.28 |
| `jest-expo`                      | 58.0.16 |
| `react-native-reanimated`        | 4.7.1   |
| `react-native-safe-area-context` | 5.11.1  |
| `react-native-screens`           | 4.30.1  |
| `react-native-web`               | 0.21.4  |
| `react-native-worklets`          | 0.13.0  |

The app is configured with the New Architecture enabled (`newArchEnabled` in `app.json`), package `com.kyro.app`, scheme `kyro`, portrait orientation, typed routes enabled. The mobile README records the same versions.

## Alternatives considered

- **An older SDK:** no reason to pin an older release; 58.1.1 was the latest stable at scaffold time.
- **Floating the Expo version (`^58`):** rejected at scaffold time — a floating version would let an install silently pull a new SDK with different native dependencies. Superseded by the addendum below: the floor is now 58, and upgrades above it are allowed when verified with `expo-doctor` as a discrete, recorded change.

## Consequences

- All Expo-managed native dependencies must be compatible with SDK 58; verify compatibility before installing any new library (spec §12.1).
- The app must not depend on Expo Go for all production functionality; move to Expo dev builds in M1, before any native feature lands.
- TypeScript in this repository is pinned at 5.9.3, even though the Expo template ships TypeScript 6 — upgrade it deliberately, never by accident.

## Addendum — 8 December 2026 (founder direction)

- **SDK floor is 58, not an exact pin.** Expo SDK 58 and above: 58 is the minimum, and upgrades above 58 are allowed when verified with `expo-doctor` as a discrete, recorded change. This supersedes the "floating the Expo version rejected" position above. The working version stays 58.1.1 until a verified upgrade is made. No SDK upgrade was made as part of the repository split.
- **Tab navigation uses the NativeTab component** (Expo Router native tabs) instead of the JavaScript `Tabs` component. The exact import path and API were verified against the installed `expo-router` 58.x package, not guessed: the import is `expo-router/native-tabs`, exporting `NativeTabs` with `NativeTabs.Trigger` (and `Trigger.Icon`, `Trigger.Label`, `Trigger.Badge`, `Trigger.VectorIcon`). The five tabs remain Home, Discover, Create, Inbox, You, with Create prominent as the specification requires. Implementation detail and limitation recorded in `app/(tabs)/_layout.tsx`:
  - Prominence is expressed with the trigger's `prominent` prop, which takes effect only on iOS 27+. On Android and web the native tab bar has no prominent-centre concept, so Create renders there as a regular tab, distinguished only by its filled `add-circle` glyph.
  - NativeTabs rasterises vector icons at a fixed 24pt, so the larger (32pt) centre icon the JavaScript `Tabs` version drew for Create cannot be expressed. There is no per-icon size prop in the NativeTabs API in expo-router 58.0.34.
  - The web implementation renders tab titles only (no icons).
  - No custom tab bar was built to work around these limits — that would defeat the point of using native tabs. If the founder wants a visually prominent centre action on Android/web as well, that is a new decision: either a custom tab bar (giving up native tabs) or an SDK upgrade that extends the NativeTabs API.
