import { useEffect } from 'react';
import { router } from 'expo-router';
import { useOnboarding } from '@/hooks/useOnboarding';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { getColors } from '@/utils/theme';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function Index() {
  const { hasCompletedOnboarding, loading } = useOnboarding();
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  useEffect(() => {
    if (loading) {
      return;
    }

    if (!hasCompletedOnboarding) {
      router.replace('/onboarding');
    } else {
      router.replace('/(tabs)');
    }
  }, [hasCompletedOnboarding, loading]);

  if (loading) {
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
