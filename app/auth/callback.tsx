import { useEffect } from 'react';
import { router } from 'expo-router';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useColorScheme } from '@/hooks/useColorScheme';
import { getColors } from '@/utils/theme';
import { supabase } from '@/utils/supabase';

export default function AuthCallbackScreen() {
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  useEffect(() => {
    const handleAuthCallback = async () => {
      if (!supabase) {
        router.replace('/auth/sign-in');
        return;
      }

      try {
        // Wait a bit for Supabase to process the OAuth callback
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Get the session from the URL hash/query params
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('Auth callback error:', error);
          router.replace('/auth/sign-in');
          return;
        }

        if (session) {
          // Successfully authenticated
          router.replace('/(tabs)');
        } else {
          // Try to get user one more time
          const { data: { user } } = await supabase.auth.getUser();
          if (user) {
            router.replace('/(tabs)');
          } else {
            // No session, redirect to sign-in
            router.replace('/auth/sign-in');
          }
        }
      } catch (error) {
        console.error('Callback error:', error);
        router.replace('/auth/sign-in');
      }
    };

    handleAuthCallback();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});




