import { ScrollView, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useExpensesContext } from '@/context/ExpensesContext';
import { useColorScheme } from '@/hooks/useColorScheme';
import { BorderRadius, Layout, Shadows, Spacing } from '@/constants/Spacing';
import { getColors } from '@/utils/theme';

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-SG', {
    style: 'currency',
    currency: 'SGD',
    maximumFractionDigits: 2,
  }).format(amount);
}

export default function HomeScreen() {
  const { balances, activities, loading } = useExpensesContext();
  const colorScheme = useColorScheme();
  const colors = getColors(colorScheme);

  const summaryCards = [
    { label: 'You are owed', value: formatCurrency(balances.youAreOwed) },
    { label: 'You owe', value: formatCurrency(balances.youOwe) },
    { label: 'Net balance', value: formatCurrency(balances.totalBalance) },
  ];

  return (
    <ScrollView style={[styles.screen, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <ThemedText type="title">Home</ThemedText>
        <ThemedText style={{ color: colors.muted }}>
          {loading ? 'Loading local data...' : 'Your local-first split summary'}
        </ThemedText>
      </View>

      <View style={styles.grid}>
        {summaryCards.map((card) => (
          <ThemedView
            key={card.label}
            style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
          >
            <ThemedText style={[styles.statLabel, { color: colors.muted }]}>{card.label}</ThemedText>
            <ThemedText type="subtitle">{card.value}</ThemedText>
          </ThemedView>
        ))}
      </View>

      <ThemedView style={[styles.panel, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <ThemedText type="subtitle">Recent activity</ThemedText>
        {activities.slice(0, 3).map((activity) => (
          <View key={activity.id} style={styles.row}>
            <View style={[styles.marker, { backgroundColor: colors.primary }]} />
            <View style={styles.rowCopy}>
              <ThemedText type="defaultSemiBold">{activity.title}</ThemedText>
              <ThemedText style={{ color: colors.muted }}>{activity.description}</ThemedText>
            </View>
          </View>
        ))}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: Layout.screenPadding,
    gap: Spacing.xl,
  },
  header: {
    gap: Spacing.sm,
    paddingTop: 20,
  },
  grid: {
    gap: Spacing.md,
  },
  statCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    padding: Layout.cardPadding,
    gap: Spacing.sm,
    ...Shadows.sm,
  },
  statLabel: {
    fontSize: 14,
  },
  panel: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    padding: Layout.cardPadding,
    gap: Spacing.lg,
    ...Shadows.sm,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.md,
    alignItems: 'flex-start',
  },
  marker: {
    width: 10,
    height: 10,
    borderRadius: 999,
    marginTop: 8,
  },
  rowCopy: {
    flex: 1,
    gap: 4,
  },
});
