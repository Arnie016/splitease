import { Stack } from 'expo-router';
import { useColorScheme } from '@/hooks/useColorScheme';
import { getColors } from '@/utils/theme';

export default function AuthLayout() {
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="sign-in" />
      <Stack.Screen name="sign-up" />
      <Stack.Screen name="callback" />
    </Stack>
  );
}
