import { ScrollView, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useExpensesContext } from '@/context/ExpensesContext';
import { useColorScheme } from '@/hooks/useColorScheme';
import { BorderRadius, Layout, Shadows, Spacing } from '@/constants/Spacing';
import { getColors } from '@/utils/theme';

export default function GroupsScreen() {
  const { groups } = useExpensesContext();
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  return (
    <ScrollView style={[styles.screen, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <ThemedText type="title">Groups</ThemedText>
        <ThemedText style={{ color: colors.muted }}>
          Shared spaces for trips, homes, and one-off plans.
        </ThemedText>
      </View>

      {groups.map((group) => (
        <ThemedView
          key={group.id}
          style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
          <ThemedText type="subtitle">{group.name}</ThemedText>
          <ThemedText style={{ color: colors.muted }}>
            {group.members.map((member) => member.name).join(', ')}
          </ThemedText>
          <ThemedText type="defaultSemiBold">
            {group.youOwe ? 'You owe this group' : 'This group owes you'} {Math.abs(group.totalBalance).toFixed(2)} SGD
          </ThemedText>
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
});
