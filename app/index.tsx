import { useEffect } from 'react';
import { router } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { useOnboarding } from '@/hooks/useOnboarding';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { getColors } from '@/utils/theme';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function Index() {
  const { isSignedIn, loading: authLoading } = useAuth();
  const { hasCompletedOnboarding, loading: onboardingLoading } = useOnboarding();
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  useEffect(() => {
    if (!authLoading && !onboardingLoading) {
      if (!hasCompletedOnboarding) {
        router.replace('/onboarding');
      } else {
        // Allow app to work without sign-in (local-only mode)
        router.replace('/(tabs)');
      }
    }
  }, [isSignedIn, authLoading, hasCompletedOnboarding, onboardingLoading]);

  if (authLoading || onboardingLoading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});