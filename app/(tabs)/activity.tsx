import { ScrollView, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useExpensesContext } from '@/context/ExpensesContext';
import { useColorScheme } from '@/hooks/useColorScheme';
import { BorderRadius, Layout, Shadows, Spacing } from '@/constants/Spacing';
import { getColors } from '@/utils/theme';

export default function ActivityScreen() {
  const { activities } = useExpensesContext();
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  return (
    <ScrollView style={[styles.screen, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <ThemedText type="title">Activity</ThemedText>
        <ThemedText style={{ color: colors.muted }}>
          A compact timeline of the latest expense and group actions.
        </ThemedText>
      </View>

      {activities.map((activity) => (
        <ThemedView
          key={activity.id}
          style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
          <View style={styles.topRow}>
            <ThemedText type="defaultSemiBold">{activity.title}</ThemedText>
            <ThemedText style={{ color: colors.muted }}>{activity.date}</ThemedText>
          </View>
          <ThemedText>{activity.description}</ThemedText>
          {typeof activity.amount === 'number' ? (
            <ThemedText style={{ color: colors.primary }}>{activity.amount.toFixed(2)} SGD</ThemedText>
          ) : null}
        </ThemedView>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: Layout.screenPadding,
    gap: Spacing.lg,
  },
  header: {
    gap: Spacing.sm,
    paddingTop: 20,
  },
  card: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    padding: Layout.cardPadding,
    gap: Spacing.sm,
    ...Shadows.sm,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
});
