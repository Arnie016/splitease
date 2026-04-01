import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface LogoProps {
  size?: number;
  color?: string;
}

export default function Logo({ size = 70, color = '#2E7D32' }: LogoProps) {
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Ionicons name="wallet" size={size * 0.7} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});




