/**
 * Root layout — the entry point Expo Router renders.
 *
 * Responsibilities, and only these: mount the app providers (TanStack Query
 * + theme), mount the navigation stack, load the brand fonts, and hide the
 * splash screen once the first frame is ready. The Sora + Inter variable
 * files live in `assets/fonts/` (identity v2, verified SHA-256) and are
 * loaded here with `expo-font` (direct dependency since 9 Dec 2026, OD-02):
 * the first frame is held until the fonts are in, or until loading errors —
 * on error the app continues with system fonts and logs a warning, it never
 * blocks on fonts. The fonts are loaded and available to screens; no screen
 * sets a custom `fontFamily` yet, so adopting Sora/Inter in the theme is
 * the next step when screens are built. Per-weight rendering on-device
 * (OD-02 evidence) is still to be proven on a real device; see Part IV
 * OD-02.
 *
 * `react-native-reanimated` is imported for its side effect: Reanimated
 * must be initialised before any screen that uses it mounts, and importing
 * it here guarantees that regardless of which tab loads first.
 */
import '../global.css';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';
import { AppProviders } from '../src/providers/AppProviders';
import { useTheme } from '../src/theme/ThemeProvider';

export const unstable_settings = {
  // Ensure that reloading on any screen keeps the tab navigator as the
  // anchor, so the back button always has somewhere to go.
  anchor: '(tabs)',
};

// Prevent the splash screen from auto-hiding before the first frame is ready.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // Static `require()` is how Expo/Metro bundles font assets: an ESM import
  // of a .ttf has no type declaration (TS2307) and Metro resolves the
  // asset through the require call. The lint rule is disabled for these
  // two lines only.
  const [fontsLoaded, fontError] = useFonts({
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    Sora: require('../assets/fonts/Sora-Variable.ttf'),
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    Inter: require('../assets/fonts/Inter-Variable.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      if (fontError) {
        // Fonts are an enhancement, not a gate: log and continue with
        // system fonts rather than leaving the user on the splash screen.
        console.warn('Fonts failed to load, continuing with system fonts', fontError);
      }
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  // Hold the first frame until the fonts are in (or have failed): showing
  // the app in system fonts and then swapping to Sora/Inter would flash.
  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <AppProviders>
      <ThemedStatusBar />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
      </Stack>
    </AppProviders>
  );
}

/**
 * The status bar follows the in-app theme, not the OS scheme: the app is
 * dark-first by design, and an OS-light device would otherwise render dark
 * status-bar text on the dark app background.
 */
function ThemedStatusBar() {
  const { themeName } = useTheme();
  return <StatusBar style={themeName === 'dark' ? 'light' : 'dark'} />;
}
