import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useAuth } from '@/hooks/useAuth';
import { useColorScheme } from '@/hooks/useColorScheme';
import { BorderRadius, Layout, Shadows, Spacing } from '@/constants/Spacing';
import { getColors } from '@/utils/theme';
import { hasSupabaseConfig } from '@/utils/supabase';

export default function SignInScreen() {
  const { isSignedIn, mode } = useAuth();
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  if (isSignedIn) {
    router.replace('/(tabs)');
    return null;
  }

  return (
    <ThemedView style={styles.screen}>
      <ThemedView style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <ThemedText type="title">Sign in</ThemedText>
        <ThemedText>
          SplitEase is currently organized as a local-first app. Backend auth can be layered in when the real sync flows are ready.
        </ThemedText>
        <ThemedText style={{ color: colors.muted }}>
          Current mode: {mode === 'supabase' && hasSupabaseConfig ? 'Supabase configured' : 'Local-only'}
        </ThemedText>
      </ThemedView>

      <Pressable style={[styles.button, { backgroundColor: colors.primary }]} onPress={() => router.replace('/(tabs)')}>
        <ThemedText style={styles.buttonText}>Continue in local mode</ThemedText>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: Layout.screenPadding,
    justifyContent: 'center',
    gap: Spacing.lg,
  },
  card: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    padding: Layout.cardPadding,
    gap: Spacing.md,
    ...Shadows.sm,
  },
  button: {
    borderRadius: BorderRadius.lg,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
