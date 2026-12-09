/**
 * Scaffold screen — the shared shell for every M0 tab placeholder.
 *
 * M0 ships no features, only the skeleton the features will hang on. Each
 * tab therefore states its route name and that it is scaffolding, in plain
 * text, so nobody mistakes a placeholder for a shipped screen. No fake
 * posts, users, Loops or content are rendered anywhere — an empty state
 * that pretends to be content would be worse than an honest blank.
 */
import { fontSize, spacing } from '@kyro/design-tokens';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';

interface ScaffoldScreenProps {
  /** The Expo Router route, e.g. `(tabs)/discover`. Shown verbatim. */
  routeName: string;
  /** Short human label for the tab, e.g. `Discover`. */
  title: string;
  /** Optional extra content below the scaffolding notice. */
  children?: ReactNode;
}

export function ScaffoldScreen({ routeName, title, children }: ScaffoldScreenProps) {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: spacing.xl,
      backgroundColor: theme.background,
    },
    title: {
      color: theme.text,
      fontSize: fontSize.title,
      fontWeight: '700',
      marginBottom: spacing.sm,
    },
    route: {
      color: theme.textSecondary,
      fontSize: fontSize.bodySmall,
      marginBottom: spacing.lg,
    },
    notice: {
      color: theme.textSecondary,
      fontSize: fontSize.body,
      lineHeight: fontSize.body * 1.5,
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.route}>Route: {routeName}</Text>
      <Text style={styles.notice}>Scaffolding — not implemented (M1/M2/M3).</Text>
      {children}
    </View>
  );
}
