import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import Logo from '@/assets/images/logo';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useColorScheme } from '@/hooks/useColorScheme';
import { useOnboarding } from '@/hooks/useOnboarding';
import { BorderRadius, Layout, Shadows, Spacing } from '@/constants/Spacing';
import { getColors } from '@/utils/theme';

const valueProps = [
  'Track balances clearly',
  'Keep group expenses together',
  'Stay local-first until you are ready to sync',
];

export default function OnboardingScreen() {
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);
  const { completeOnboarding } = useOnboarding();

  async function handleContinue() {
    await completeOnboarding();
    router.replace('/(tabs)');
  }

  return (
    <ThemedView style={styles.screen}>
      <View style={styles.hero}>
        <View style={[styles.logoWrap, { backgroundColor: colors.surface }]}>
          <Logo size={72} color={colors.primary} />
        </View>
        <ThemedText type="title" style={styles.title}>
          Split shared spending without the mess.
        </ThemedText>
        <ThemedText style={[styles.subtitle, { color: colors.muted }]}>
          SplitEase keeps balances, groups, and activity in one calm place.
        </ThemedText>
      </View>

      <ThemedView style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {valueProps.map((item) => (
          <View key={item} style={styles.valueRow}>
            <View style={[styles.dot, { backgroundColor: colors.primary }]} />
            <ThemedText style={styles.valueText}>{item}</ThemedText>
          </View>
        ))}
      </ThemedView>

      <Pressable style={[styles.button, { backgroundColor: colors.primary }]} onPress={handleContinue}>
        <ThemedText style={styles.buttonText}>Continue</ThemedText>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: Layout.screenPadding,
    justifyContent: 'space-between',
  },
  hero: {
    paddingTop: 72,
    gap: Spacing.lg,
  },
  logoWrap: {
    width: 96,
    height: 96,
    borderRadius: BorderRadius.xl,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.md,
  },
  title: {
    lineHeight: 40,
  },
  subtitle: {
    fontSize: 17,
    lineHeight: 25,
  },
  card: {
    borderRadius: BorderRadius.xl,
    padding: Layout.cardPadding,
    borderWidth: 1,
    gap: Spacing.md,
    ...Shadows.sm,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 999,
  },
  valueText: {
    flex: 1,
  },
  button: {
    marginBottom: 24,
    borderRadius: BorderRadius.lg,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
});
