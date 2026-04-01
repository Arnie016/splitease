import React from 'react';
import { View, ViewProps } from 'react-native';
import { useColorScheme } from '@/hooks/useColorScheme';
import { getColors } from '@/utils/theme';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedView({
  style,
  lightColor,
  darkColor,
  ...rest
}: ThemedViewProps) {
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);
  const backgroundColor = colorScheme === 'dark' ? darkColor : lightColor;
  const resolvedBackgroundColor = backgroundColor ?? colors.background;

  return (
    <View
      style={[{ backgroundColor: resolvedBackgroundColor }, style]}
      {...rest}
    />
  );
}
