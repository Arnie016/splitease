import { useState, useEffect } from 'react';
import { Expense, Group, Activity } from '@/types';

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);

  // Calculate balances
  const calculateBalances = () => {
    let youOwe = 0;
    let youAreOwed = 0;

    expenses.forEach((expense) => {
      expense.participants.forEach((participant) => {
        if (participant.userId === '1') { // Current user ID
          if (participant.amount > 0) {
            youOwe += participant.amount;
          } else {
            youAreOwed += Math.abs(participant.amount);
          }
        }
      });
    });

    return { youOwe, youAreOwed, totalBalance: youAreOwed - youOwe };
  };

  const addExpense = (expense: Expense) => {
    setExpenses((prev) => [...prev, expense]);
    
    // Add to activities
    const activity: Activity = {
      id: `activity-${Date.now()}`,
      type: 'expense',
      date: expense.date,
      data: expense,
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
      date: new Date().toISOString(),
      data: group,
      groupId: group.id,
      userId: '1',
    };
    setActivities((prev) => [activity, ...prev]);
  };

  const balances = calculateBalances();

  return {
    expenses,
    groups,
    activities,
    balances,
    addExpense,
    addGroup,
    setExpenses,
    setGroups,
  };
}




