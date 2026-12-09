/**
 * Jest configuration for the Kyro mobile app.
 *
 * `jest-expo` is the preset Expo ships for each SDK: it wires babel-jest with
 * `babel-preset-expo`, maps React Native's asset imports, and mocks the
 * native modules that have no JS implementation in a test run. The preset is
 * pinned to the SDK (58.x) so a preset/SDK mismatch fails loudly at install
 * time instead of producing obscure transform errors.
 */
module.exports = {
  preset: 'jest-expo',
  // Cache inside the app, not in /tmp: /tmp on this machine is a 512 MB
  // tmpfs that the transform cache can fill (ENOSPC mid-run), and the
  // default `node_modules/.cache` location sits under setgid `nogroup`
  // directories, which makes Jest's atomic cache writes fail here — the
  // writer runs as root and `chown`s rewritten cache files to the
  // destination's uid/gid, and this sandbox refuses `chown` to gid 65534
  // with EPERM on the second run (the first run creates the files, so it
  // passes). `.jest-cache/` is owned root:root with no `nogroup` group
  // inheritance, so rewritten files stay uid 0 / gid 0 and the `chown`
  // succeeds. The directory is git-ignored; delete it any time.
  cacheDirectory: '<rootDir>/.jest-cache',
  // `setupFiles` (not `setupFilesAfterEachEnv`): this file only assigns a
  // global flag, which must exist before any test module loads. Using the
  // earlier hook also produced a spurious "unknown option" validation
  // warning under jest-expo's preset, which `setupFiles` does not.
  setupFiles: ['<rootDir>/jest.setup.js'],
  // The root layout imports `global.css` (NativeWind/Tailwind stylesheet).
  // Jest cannot parse CSS, so stylesheet imports resolve to an empty stub;
  // the real stylesheet is verified by `expo export`, not by unit tests.
  moduleNameMapper: {
    '\\.css$': '<rootDir>/__mocks__/cssMock.js',
  },
  testMatch: ['**/__tests__/**/*.test.[jt]s?(x)', '**/?(*.)+(spec|test).[jt]s?(x)'],
  testPathIgnorePatterns: ['/node_modules/', '/.expo/'],
  // Keep the preset's transform rules exactly: jest-expo already allows
  // `.pnpm` (every dependency in a pnpm workspace lives under
  // `node_modules/.pnpm/`) and the React Native / Expo packages through the
  // transformer. Overriding this list — for example with the classic
  // non-pnpm pattern — leaves `@react-native/jest-preset/jest/setup.js`
  // untransformed, and Jest then fails to load it because that file uses
  // ESM syntax with Flow annotations.
  transformIgnorePatterns: [
    '/node_modules/(?!(.pnpm|react-native|@react-native|@react-native-community|expo|@expo|@expo-google-fonts|react-navigation|@react-navigation|@sentry/react-native|native-base|standard-navigation))',
    // Disable transforming the reanimated plugin in multi-platform tests, causing "Reentrant plugin detected trying to load react-native-reanimated/plugin.."
    '/node_modules/react-native-reanimated/plugin/',
    // Disable transforming the react-native babel preset, since it's part of the transformer itself
    '/node_modules/@react-native/babel-preset/',
  ],
};
