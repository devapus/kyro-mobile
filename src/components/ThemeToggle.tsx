/**
 * Theme toggle — the M0 theme switch.
 *
 * One press flips the scheme in the theme store; the theme provider
 * repaints the root background from the tokens of the new scheme. The label
 * always names the scheme that will be switched *to*, so the control is
 * unambiguous to a screen reader: "Switch to light theme" while dark is
 * active, and vice versa.
 */
import { fontSize, minTouchTarget, radii, spacing } from '@kyro/design-tokens';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';

export function ThemeToggle() {
  const { theme, themeName, toggleTheme } = useTheme();
  const nextTheme = themeName === 'dark' ? 'light' : 'dark';

  const styles = StyleSheet.create({
    button: {
      alignItems: 'center',
      backgroundColor: theme.surfaceRaised,
      borderColor: theme.border,
      borderRadius: radii.md,
      borderWidth: 1,
      justifyContent: 'center',
      minHeight: minTouchTarget,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
    },
    label: {
      color: theme.text,
      fontSize: fontSize.body,
      fontWeight: '600',
    },
    hint: {
      color: theme.textSecondary,
      fontSize: fontSize.caption,
      marginTop: spacing.xs,
    },
  });

  return (
    <Pressable
      accessibilityLabel={`Switch to ${nextTheme} theme`}
      accessibilityRole="button"
      onPress={toggleTheme}
      style={styles.button}
      testID="theme-toggle"
    >
      <Text style={styles.label}>Theme: {themeName === 'dark' ? 'Dark' : 'Light'}</Text>
      <Text style={styles.hint}>Tap to switch to {nextTheme} theme</Text>
    </Pressable>
  );
}
