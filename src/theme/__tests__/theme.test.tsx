/**
 * Theme tests — the switch must change the rendered background, not just a
 * value in the store.
 *
 * The test renders the real You tab (which owns the toggle) inside the real
 * providers, presses the toggle, and reads the background colour off the
 * provider's root view. If the provider stopped painting the background, or
 * the toggle stopped reaching the store, this test fails — a test that only
 * asserted the store value would pass in both cases.
 *
 * React Native Testing Library v14 renders asynchronously and returns its
 * queries from `render()`: the tests use that returned result, not the
 * imported `screen` object, whose binding does not update under Jest's
 * CommonJS transform.
 */
import { fireEvent, render } from '@testing-library/react-native';
import type { RenderResult } from '@testing-library/react-native';
import { colors } from '@kyro/design-tokens';
import YouScreen from '../../../app/(tabs)/you';
import { AppProviders } from '../../providers/AppProviders';
import { useTheme } from '../../theme/ThemeProvider';
import { useThemeStore } from '../../store/themeStore';

function backgroundColor(result: RenderResult): string | undefined {
  const style = result.getByTestId('theme-background').props.style as {
    backgroundColor?: string;
  };
  return style.backgroundColor;
}

async function renderYouScreen() {
  return render(
    <AppProviders>
      <YouScreen />
    </AppProviders>,
  );
}

describe('theme switch', () => {
  beforeEach(() => {
    // The theme store is a module singleton: reset it so tests cannot leak
    // a scheme into each other.
    useThemeStore.setState({ themeName: 'dark' });
  });

  it('starts on the dark theme background', async () => {
    const result = await renderYouScreen();

    expect(backgroundColor(result)).toBe(colors.dark.background);
  });

  it('switches the rendered background to light when the toggle is pressed', async () => {
    const result = await renderYouScreen();

    await fireEvent.press(result.getByTestId('theme-toggle'));

    expect(backgroundColor(result)).toBe(colors.light.background);
    expect(result.getByText('Theme: Light')).toBeTruthy();
  });

  it('switches back to dark on a second press', async () => {
    const result = await renderYouScreen();

    await fireEvent.press(result.getByTestId('theme-toggle'));
    await fireEvent.press(result.getByTestId('theme-toggle'));

    expect(backgroundColor(result)).toBe(colors.dark.background);
    expect(result.getByText('Theme: Dark')).toBeTruthy();
  });

  it('useTheme throws outside a ThemeProvider', async () => {
    // A screen that needs colours without a provider is a wiring bug; the
    // hook fails loudly instead of rendering with an undefined palette.
    // Rendering a throwing component logs through console.error; silence
    // that output for this test only so the failure stays readable.
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const Broken = () => {
      useTheme();
      return null;
    };
    try {
      await expect(render(<Broken />)).rejects.toThrow(
        'useTheme must be used inside a ThemeProvider',
      );
    } finally {
      consoleSpy.mockRestore();
    }
  });
});
