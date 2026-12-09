/**
 * You tab — the profile's future home, and the theme switch in M0.
 *
 * The profile view/edit screens land in M1; settings land in M3. What this
 * tab genuinely owns today is the theme switch — the one piece of local
 * state the app already has — plus an honest statement that no session
 * exists yet, because authentication also lands in M1.
 */
import { fontSize, spacing } from '@kyro/design-tokens';
import { StyleSheet, Text, View } from 'react-native';
import { ScaffoldScreen } from '../../src/components/ScaffoldScreen';
import { ThemeToggle } from '../../src/components/ThemeToggle';
import { useSessionStore } from '../../src/store/sessionStore';
import { useTheme } from '../../src/theme/ThemeProvider';

export default function YouScreen() {
  const { theme } = useTheme();
  const sessionStatus = useSessionStore((state) => state.status);

  const styles = StyleSheet.create({
    section: {
      marginTop: spacing.xl,
    },
    note: {
      color: theme.textSecondary,
      fontSize: fontSize.bodySmall,
      lineHeight: fontSize.bodySmall * 1.5,
      marginTop: spacing.md,
    },
  });

  return (
    <ScaffoldScreen routeName="(tabs)/you" title="You">
      <View style={styles.section}>
        <ThemeToggle />
        <Text style={styles.note}>
          Signed in: {sessionStatus === 'signed-in' ? 'Yes' : 'No'} — authentication lands in M1.
        </Text>
      </View>
    </ScaffoldScreen>
  );
}
