import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { mockUser } from '@/constants/data';
import { useExpensesContext } from '@/context/ExpensesContext';
import { useAuth } from '@/hooks/useAuth';
import { useColorScheme } from '@/hooks/useColorScheme';
import { useOnboarding } from '@/hooks/useOnboarding';
import { BorderRadius, Layout, Shadows, Spacing } from '@/constants/Spacing';
import { getColors } from '@/utils/theme';

export default function ProfileScreen() {
  const { resetDemoData } = useExpensesContext();
  const { resetOnboarding } = useOnboarding();
  const { mode, isSignedIn } = useAuth();
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  async function handleReset() {
    await resetDemoData();
  }

  async function handleReplayOnboarding() {
    await resetOnboarding();
    router.replace('/onboarding');
  }

  return (
    <ThemedView style={styles.screen}>
      <ThemedView style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <ThemedText type="title">{mockUser.name}</ThemedText>
        <ThemedText>{mockUser.email}</ThemedText>
        <ThemedText style={{ color: colors.muted }}>
          Auth mode: {mode === 'supabase' ? (isSignedIn ? 'Supabase session active' : 'Supabase available') : 'Local-only'}
        </ThemedText>
      </ThemedView>

      <Pressable style={[styles.button, { backgroundColor: colors.primary }]} onPress={handleReset}>
        <ThemedText style={styles.buttonText}>Reset demo data</ThemedText>
      </Pressable>

      <Pressable style={[styles.button, { backgroundColor: colors.surface, borderColor: colors.border }]} onPress={handleReplayOnboarding}>
        <ThemedText>Replay onboarding</ThemedText>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: Layout.screenPadding,
    gap: Spacing.lg,
    paddingTop: 40,
  },
  card: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    padding: Layout.cardPadding,
    gap: Spacing.sm,
    ...Shadows.sm,
  },
  button: {
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    paddingVertical: 16,
    paddingHorizontal: 18,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
