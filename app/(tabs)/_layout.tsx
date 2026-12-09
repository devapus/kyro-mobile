/**
 * Tab navigator — the five-tab bottom navigation (spec §10.1), built on
 * Expo Router native tabs.
 *
 * Home, Discover, Create, Inbox, You. Create is the prominent middle tab
 * because creation is the signature action of a participation-first
 * network — but in M0 it opens a menu with nothing enabled, and says so.
 *
 * Implementation note (ADR-004 addendum, 8 December 2026): this layout
 * uses `NativeTabs` from `expo-router/native-tabs` — the stable subpath
 * export of the installed expo-router 58.0.34 — instead of the JavaScript
 * `Tabs` component. The import path and the API below were verified
 * against that installed package (`node_modules/expo-router/build/
 * native-tabs/`), not taken from memory:
 *
 * - `NativeTabs.Trigger` declares a tab by route `name`; its `Icon`,
 *   `Label` (and `Badge`) children configure the tab bar item.
 * - Icons are vector icons via `Trigger.VectorIcon`, passed as the
 *   `src` of `Trigger.Icon`. The native side rasterises them at a fixed
 *   24pt (`convertComponentSrcToImageSource` in the installed package),
 *   so there is no per-icon size prop — the larger centre icon the
 *   JavaScript `Tabs` version drew for Create (32pt `add-circle`) cannot
 *   be expressed here.
 * - Prominence is expressed with the trigger's `prominent` prop. It is
 *   the native answer to a prominent centre tab, but it takes effect
 *   only on iOS 27+ ("shows the tab on its own surface in the tab bar,
 *   which stays visible when the tab bar minimizes"). On Android and web
 *   the native tab bar has no prominent-centre concept, so Create renders
 *   there as a regular tab — distinguished only by its filled
 *   `add-circle` glyph against the other tabs' outline glyphs. That is a
 *   limitation of the NativeTabs API in expo-router 58.0.34, recorded
 *   here rather than worked around with a custom tab bar (which would
 *   defeat the point of using native tabs).
 * - The web implementation renders tab titles only (no icons); `expo
 *   export --platform web` still bundles all five tabs.
 *
 * Tab colours come from the design tokens via the theme hook; no hex
 * values are hardcoded here. `backgroundColor` has no effect on iOS 26+
 * (the system draws the tab bar background there); it is kept for
 * Android and web.
 */
import { Ionicons } from '@expo/vector-icons';
import { NativeTabs } from 'expo-router/native-tabs';
import { Platform } from 'react-native';
import { useTheme } from '../../src/theme/ThemeProvider';

export default function TabLayout() {
  const { theme } = useTheme();

  // The triggers MUST be direct children of <NativeTabs>: the navigator
  // keeps only children whose element type is exactly NativeTabTrigger
  // (`filterAllowedChildrenElements` in expo-router) and drops everything
  // else. A wrapper component around a trigger hides it, the navigator
  // sees zero screens, and the tab bar renders nothing.
  //
  // Icons are native-only. A VectorIcon is converted to an image source
  // with `expo-font`'s `renderToImageAsync`, which does not exist on web —
  // the web static export fails in the server render pass on it, and the
  // web tab bar renders titles only anyway (`NativeTabsView.web`), so no
  // icon is lost there. The Icon element itself stays a direct child of
  // its Trigger (no wrapper); the gate only decides whether it renders.
  const showIcons = Platform.OS !== 'web';

  return (
    <NativeTabs
      iconColor={{ default: theme.textMuted, selected: theme.blueText }}
      labelStyle={{
        default: { color: theme.textMuted, fontSize: 12 },
        selected: { color: theme.blueText, fontSize: 12 },
      }}
      backgroundColor={theme.surface}
    >
      <NativeTabs.Trigger name="index">
        {showIcons && (
          <NativeTabs.Trigger.Icon
            src={<NativeTabs.Trigger.VectorIcon family={Ionicons} name="home-outline" />}
          />
        )}
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="discover">
        {showIcons && (
          <NativeTabs.Trigger.Icon
            src={<NativeTabs.Trigger.VectorIcon family={Ionicons} name="compass-outline" />}
          />
        )}
        <NativeTabs.Trigger.Label>Discover</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="create" prominent>
        {showIcons && (
          <NativeTabs.Trigger.Icon
            src={<NativeTabs.Trigger.VectorIcon family={Ionicons} name="add-circle" />}
          />
        )}
        <NativeTabs.Trigger.Label>Create</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="inbox">
        {showIcons && (
          <NativeTabs.Trigger.Icon
            src={<NativeTabs.Trigger.VectorIcon family={Ionicons} name="mail-outline" />}
          />
        )}
        <NativeTabs.Trigger.Label>Inbox</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="you">
        {showIcons && (
          <NativeTabs.Trigger.Icon
            src={<NativeTabs.Trigger.VectorIcon family={Ionicons} name="person-outline" />}
          />
        )}
        <NativeTabs.Trigger.Label>You</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
