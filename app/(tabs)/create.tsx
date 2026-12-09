/**
 * Create tab — the creation menu.
 *
 * The menu lists only enabled capabilities. In M0 none are enabled: posts
 * land in M1, Loops in M2, Spaces in M3. The planned actions are shown as
 * explicitly disabled rows — never as working buttons — so the menu is
 * honest about what exists today and what is coming, and a tap on a
 * disabled row does nothing.
 */
import { fontSize, radii, spacing } from '@kyro/design-tokens';
import { StyleSheet, Text, View } from 'react-native';
import { ScaffoldScreen } from '../../src/components/ScaffoldScreen';
import { useTheme } from '../../src/theme/ThemeProvider';

/**
 * Creation actions and the milestone that enables each one. `enabled` is
 * false for every row in M0; a row becomes enabled only when its milestone
 * ships the feature and its API endpoint.
 */
const CREATE_ACTIONS = [
  { label: 'Post', milestone: 'M1', enabled: false },
  { label: 'Loop', milestone: 'M2', enabled: false },
  { label: 'Space', milestone: 'M3', enabled: false },
] as const;

export default function CreateScreen() {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    statement: {
      color: theme.text,
      fontSize: fontSize.body,
      fontWeight: '600',
      marginTop: spacing.xl,
    },
    row: {
      backgroundColor: theme.surface,
      borderColor: theme.border,
      borderRadius: radii.md,
      borderWidth: 1,
      marginTop: spacing.sm,
      opacity: 0.6,
      padding: spacing.lg,
    },
    rowLabel: {
      color: theme.text,
      fontSize: fontSize.body,
      fontWeight: '600',
    },
    rowNote: {
      color: theme.textSecondary,
      fontSize: fontSize.bodySmall,
      marginTop: spacing.xs,
    },
  });

  return (
    <ScaffoldScreen routeName="(tabs)/create" title="Create">
      <Text style={styles.statement}>No creation actions are enabled in M0.</Text>
      {CREATE_ACTIONS.map((action) => (
        <View key={action.label} style={styles.row} testID={`create-action-${action.label}`}>
          <Text style={styles.rowLabel}>{action.label}</Text>
          <Text style={styles.rowNote}>Not enabled in M0 — planned for {action.milestone}.</Text>
        </View>
      ))}
    </ScaffoldScreen>
  );
}
