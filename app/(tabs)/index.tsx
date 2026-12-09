/**
 * Home tab — the feed's future home.
 *
 * M0 ships the tab skeleton only; the feed itself lands in M1. The one real
 * behaviour on this screen is the API health check: it proves the typed
 * client, the query provider and the envelope parsing against the real API
 * (when it is running) and renders an honest error state — with retry —
 * when it is not, instead of pretending the API is up.
 */
import { fontSize, minTouchTarget, radii, spacing } from '@kyro/design-tokens';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ScaffoldScreen } from '../../src/components/ScaffoldScreen';
import { useApiHealth } from '../../src/hooks/useApiHealth';
import { ApiError } from '../../src/services/api';
import { useTheme } from '../../src/theme/ThemeProvider';

export default function HomeScreen() {
  const { theme } = useTheme();
  const health = useApiHealth();

  const styles = StyleSheet.create({
    card: {
      backgroundColor: theme.surface,
      borderColor: theme.border,
      borderRadius: radii.md,
      borderWidth: 1,
      marginTop: spacing.xl,
      padding: spacing.lg,
    },
    cardTitle: {
      color: theme.text,
      fontSize: fontSize.subheading,
      fontWeight: '600',
      marginBottom: spacing.sm,
    },
    cardText: {
      color: theme.textSecondary,
      fontSize: fontSize.bodySmall,
      lineHeight: fontSize.bodySmall * 1.5,
    },
    retryButton: {
      alignItems: 'center',
      backgroundColor: theme.surfaceRaised,
      borderColor: theme.border,
      borderRadius: radii.md,
      borderWidth: 1,
      justifyContent: 'center',
      marginTop: spacing.md,
      minHeight: minTouchTarget,
      paddingHorizontal: spacing.lg,
    },
    retryLabel: {
      color: theme.text,
      fontSize: fontSize.body,
      fontWeight: '600',
    },
  });

  let healthContent: ReactNode;
  if (health.isPending) {
    healthContent = <Text style={styles.cardText}>Checking API health…</Text>;
  } else if (health.isError) {
    const detail =
      health.error instanceof ApiError ? health.error.message : 'An unexpected error occurred.';
    healthContent = (
      <View>
        <Text style={styles.cardText}>API unreachable.</Text>
        <Text style={styles.cardText}>{detail}</Text>
        <Pressable
          accessibilityLabel="Retry API health check"
          accessibilityRole="button"
          onPress={() => void health.refetch()}
          style={styles.retryButton}
          testID="health-retry"
        >
          <Text style={styles.retryLabel}>Retry</Text>
        </Pressable>
      </View>
    );
  } else {
    healthContent = (
      <Text style={styles.cardText}>
        API reachable — {health.data.service} v{health.data.version}, uptime{' '}
        {health.data.uptimeSeconds}s.
      </Text>
    );
  }

  return (
    <ScaffoldScreen routeName="(tabs)/index" title="Home">
      <View style={styles.card}>
        <Text style={styles.cardTitle}>API health</Text>
        {healthContent}
      </View>
    </ScaffoldScreen>
  );
}
