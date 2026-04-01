import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ExpensesProvider } from '@/context/ExpensesContext';
import { useColorScheme } from '@/hooks/useColorScheme';
import { getColors } from '@/utils/theme';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  return (
    <SafeAreaProvider>
      <ExpensesProvider>
        <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="auth" />
        </Stack>
      </ExpensesProvider>
    </SafeAreaProvider>
  );
}
