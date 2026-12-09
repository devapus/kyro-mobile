/**
 * Not-found route — rendered when a deep link matches no route.
 *
 * M1 adds deep links for posts, Loops and profiles; until then this screen
 * exists so a bad link fails visibly instead of rendering a blank tab.
 */
import { Link } from 'expo-router';
import { fontSize, spacing } from '@kyro/design-tokens';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../src/theme/ThemeProvider';

export default function NotFoundScreen() {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      alignItems: 'center',
      flex: 1,
      justifyContent: 'center',
      padding: spacing.xl,
      backgroundColor: theme.background,
    },
    title: {
      color: theme.text,
      fontSize: fontSize.title,
      fontWeight: '700',
      marginBottom: spacing.sm,
    },
    body: {
      color: theme.textSecondary,
      fontSize: fontSize.body,
      marginBottom: spacing.lg,
      textAlign: 'center',
    },
    link: {
      color: theme.text,
      fontSize: fontSize.body,
      fontWeight: '600',
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Screen not found</Text>
      <Text style={styles.body}>This link doesn&apos;t match any screen in the app yet.</Text>
      <Link href="/(tabs)" style={styles.link}>
        Go to Home
      </Link>
    </View>
  );
}
