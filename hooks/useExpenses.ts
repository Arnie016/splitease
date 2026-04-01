import { useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Activity, BalanceSummary, Expense, Group, StoredExpensesState } from '@/types';
import { mockActivities, mockExpenses, mockGroups, mockUser } from '@/constants/data';

const STORAGE_KEY = 'splitease:expenses-state';

const initialState: StoredExpensesState = {
  expenses: mockExpenses,
  groups: mockGroups,
  activities: mockActivities,
};

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>(initialState.expenses);
  const [groups, setGroups] = useState<Group[]>(initialState.groups);
  const [activities, setActivities] = useState<Activity[]>(initialState.activities);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadState() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!raw) {
          return;
        }

        const parsed = JSON.parse(raw) as StoredExpensesState;
        if (!mounted) {
          return;
        }

        setExpenses(parsed.expenses ?? initialState.expenses);
        setGroups(parsed.groups ?? initialState.groups);
        setActivities(parsed.activities ?? initialState.activities);
      } catch (error) {
        console.warn('Failed to load local expense state.', error);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadState();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (loading) {
      return;
    }

    const state: StoredExpensesState = { expenses, groups, activities };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch((error) => {
      console.warn('Failed to persist local expense state.', error);
    });
  }, [activities, expenses, groups, loading]);

  const balances = useMemo<BalanceSummary>(() => {
    let youOwe = 0;
    let youAreOwed = 0;

    for (const expense of expenses) {
      const yourShare = expense.participants.find((participant) => participant.userId === mockUser.id);
      const ownShare = yourShare?.amount ?? 0;

      if (expense.paidBy === mockUser.id) {
        youAreOwed += Math.max(expense.amount - ownShare, 0);
      } else {
        youOwe += ownShare;
      }
    }

    return {
      youOwe,
      youAreOwed,
      totalBalance: youAreOwed - youOwe,
    };
  }, [expenses]);

  const addExpense = (expense: Expense) => {
    setExpenses((prev) => [...prev, expense]);

    const activity: Activity = {
      id: `activity-${Date.now()}`,
      type: 'expense',
      title: 'Expense added',
      description: `${expense.description} was added to the ledger.`,
      amount: expense.amount,
      date: expense.date,
      groupId: expense.groupId,
      userId: expense.paidBy,
    };
    setActivities((prev) => [activity, ...prev]);
  };

  const addGroup = (group: Group) => {
    setGroups((prev) => [...prev, group]);
    const activity: Activity = {
      id: `activity-${Date.now()}`,
      type: 'group_created',
      title: 'Group created',
      description: `${group.name} is ready for shared expenses.`,
      date: new Date().toISOString(),
      groupId: group.id,
      userId: mockUser.id,
    };
    setActivities((prev) => [activity, ...prev]);
  };

  const resetDemoData = async () => {
    setExpenses(initialState.expenses);
    setGroups(initialState.groups);
    setActivities(initialState.activities);
    await AsyncStorage.removeItem(STORAGE_KEY);
  };

  return {
    loading,
    expenses,
    groups,
    activities,
    balances,
    addExpense,
    addGroup,
    resetDemoData,
    setExpenses,
    setGroups,
  };
}
