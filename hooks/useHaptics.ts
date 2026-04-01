import * as Haptics from 'expo-haptics';

function safeImpact(style: Haptics.ImpactFeedbackStyle) {
  return Haptics.impactAsync(style).catch(() => undefined);
}

export const haptics = {
  light: () => safeImpact(Haptics.ImpactFeedbackStyle.Light),
  medium: () => safeImpact(Haptics.ImpactFeedbackStyle.Medium),
  heavy: () => safeImpact(Haptics.ImpactFeedbackStyle.Heavy),
};
