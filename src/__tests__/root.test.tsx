/**
 * Root smoke test — the providers mount without errors.
 *
 * Rendering the root layout exercises the whole composition: the TanStack
 * Query provider, the theme provider, the splash-screen calls and the
 * navigation stack. If any provider throws during mount, this test is the
 * one that catches it.
 *
 * The mocks below are declared in this file, not in `jest.setup.js`:
 * `jest.mock` calls in a setup file do not intercept imports performed at
 * module scope by the test file, so they must live here, above the imports
 * they affect (babel-jest hoists them).
 *
 * - `expo-router` is stubbed because its `Stack`/`Tabs` components need
 *   the navigation container that only `expo-router/entry` builds;
 *   rendering a layout in Jest would otherwise crash inside the router
 *   instead of testing our code. The stub renders children through, which
 *   keeps the provider smoke test meaningful; router behaviour itself is
 *   verified by running the app, not by unit tests.
 * - `react-native-reanimated` / `react-native-worklets` have no native
 *   implementation in Jest: importing Reanimated (which the root layout
 *   does for its side effect, as the Expo template requires) crashes in
 *   the Worklets native module initialiser. The mocks stand in for the
 *   native side. No screen uses Reanimated in M0.
 * - `expo-font` has no native FontLoader in Jest: the root layout's
 *   `useFonts` call would otherwise throw. The mock reports the fonts as
 *   loaded, which keeps the provider smoke test meaningful; the real
 *   loading path is verified by running the app and by `expo export`.
 *
 * React Native Testing Library v14 renders asynchronously and returns its
 * queries from `render()`: the test uses that returned result, not the
 * imported `screen` object, whose binding does not update under Jest's
 * CommonJS transform.
 */
import { render } from '@testing-library/react-native';
import { colors } from '@kyro/design-tokens';
import type { ReactNode } from 'react';

jest.mock('expo-router', () => {
  const Passthrough = ({ children }: { children?: ReactNode }) => children ?? null;
  const Screen = () => null;

  const Stack = Object.assign(Passthrough, { Screen });
  const Tabs = Object.assign(Passthrough, { Screen });

  return {
    __esModule: true,
    Stack,
    Tabs,
    Link: Passthrough,
    Redirect: () => null,
    useRouter: () => ({ push: jest.fn(), replace: jest.fn(), back: jest.fn() }),
    useLocalSearchParams: () => ({}),
    useSegments: () => [],
    usePathname: () => '/',
    ErrorBoundary: ({ children }: { children?: ReactNode }) => children ?? null,
  };
});

jest.mock('react-native-reanimated', () => ({
  __esModule: true,
  default: {},
}));

jest.mock('react-native-worklets', () => ({
  __esModule: true,
  default: {},
}));

jest.mock('expo-font', () => ({
  __esModule: true,
  useFonts: () => [true, null],
}));

import RootLayout from '../../app/_layout';

describe('root layout', () => {
  it('mounts the providers and renders the themed root', async () => {
    const result = await render(<RootLayout />);

    const style = result.getByTestId('theme-background').props.style as {
      backgroundColor?: string;
    };
    expect(style.backgroundColor).toBe(colors.dark.background);
  });
});
