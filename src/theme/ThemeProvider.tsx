/**
 * Theme provider — resolves the active design-token palette and paints the
 * app background with it.
 *
 * The provider reads the scheme name from the theme store and resolves the
 * full colour set from `@kyro/design-tokens`; screens consume colours only
 * through the `useTheme()` hook, never by importing hex values. The wrapping
 * `View` paints `theme.background` so the theme switch is visible as a real
 * background change (and testable as one), not just as a context value.
 */
import { themes } from '@kyro/design-tokens';
import type { ColorScheme, ThemeName } from '@kyro/design-tokens';
import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { useThemeStore } from '../store/themeStore';

export interface ThemeContextValue {
  /** Active scheme name. */
  themeName: ThemeName;
  /** Resolved colour palette for the active scheme. */
  theme: ColorScheme;
  /** Switch between dark and light. */
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const themeName = useThemeStore((state) => state.themeName);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const theme = themes[themeName];

  return (
    <ThemeContext.Provider value={{ themeName, theme, toggleTheme }}>
      {/* The provider owns the root background so every screen starts on the
          active theme's surface without each screen re-painting it. */}
      <View testID="theme-background" style={{ flex: 1, backgroundColor: theme.background }}>
        {children}
      </View>
    </ThemeContext.Provider>
  );
}

/**
 * Read the active theme. Throws outside a `ThemeProvider` — a screen that
 * needs colours without a provider is a wiring bug, and failing loudly here
 * is better than rendering with an undefined palette.
 */
export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext);
  if (value === null) {
    throw new Error('useTheme must be used inside a ThemeProvider');
  }
  return value;
}
