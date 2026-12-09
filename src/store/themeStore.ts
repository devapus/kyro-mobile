/**
 * Theme store — the single place that owns the app's colour scheme.
 *
 * Design tokens are dark-first (spec Part 21): the default scheme is dark,
 * and the light theme exists as a complete second palette, not as an
 * afterthought. The store holds only the scheme name; the resolved colour
 * values come from `@kyro/design-tokens` via the theme provider, so a screen
 * can never drift from the token set by caching a colour locally.
 *
 * Persistence (remembering the user's choice across launches) is an M3
 * settings concern; M0 keeps the choice in memory only, deliberately.
 */
import { create } from 'zustand';
import type { ThemeName } from '@kyro/design-tokens';

interface ThemeState {
  /** Active scheme. Defaults to dark — the dark-first direction of the spec. */
  themeName: ThemeName;
  /** Switch between dark and light. */
  toggleTheme: () => void;
  /** Set a scheme explicitly (used by settings in M3). */
  setTheme: (themeName: ThemeName) => void;
}

export const useThemeStore = create<ThemeState>()((set) => ({
  themeName: 'dark',
  toggleTheme: () => set((state) => ({ themeName: state.themeName === 'dark' ? 'light' : 'dark' })),
  setTheme: (themeName) => set({ themeName }),
}));
