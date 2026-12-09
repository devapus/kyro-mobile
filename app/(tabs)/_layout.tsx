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
import type { ComponentProps } from 'react';
import { useTheme } from '../../src/theme/ThemeProvider';

type TabIconName = ComponentProps<typeof Ionicons>['name'];

/**
 * One tab in the native tab bar. `prominent` is the native prominent-tab
 * flag (iOS 27+ only — see the header note); pass it only for Create.
 */
function TabTrigger({
  name,
  label,
  icon,
  prominent = false,
}: {
  name: string;
  label: string;
  icon: TabIconName;
  prominent?: boolean;
}) {
  return (
    <NativeTabs.Trigger name={name} prominent={prominent}>
      <NativeTabs.Trigger.Icon
        src={<NativeTabs.Trigger.VectorIcon family={Ionicons} name={icon} />}
      />
      <NativeTabs.Trigger.Label>{label}</NativeTabs.Trigger.Label>
    </NativeTabs.Trigger>
  );
}

export default function TabLayout() {
  const { theme } = useTheme();

  return (
    <NativeTabs
      iconColor={{ default: theme.textMuted, selected: theme.blueText }}
      labelStyle={{
        default: { color: theme.textMuted, fontSize: 12 },
        selected: { color: theme.blueText, fontSize: 12 },
      }}
      backgroundColor={theme.surface}
    >
      <TabTrigger name="index" label="Home" icon="home-outline" />
      <TabTrigger name="discover" label="Discover" icon="compass-outline" />
      <TabTrigger name="create" label="Create" icon="add-circle" prominent />
      <TabTrigger name="inbox" label="Inbox" icon="mail-outline" />
      <TabTrigger name="you" label="You" icon="person-outline" />
    </NativeTabs>
  );
}
