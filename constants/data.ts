import type { Activity, Expense, Group, User } from '@/types';

export const mockUser: User = {
  id: '1',
  name: 'You',
  email: 'user@example.com',
};

export const mockGroups: Group[] = [
  {
    id: '1',
    name: 'Weekend Trip',
    members: [
      { id: '1', name: 'You' },
      { id: '2', name: 'Sarah' },
      { id: '3', name: 'Mike' },
    ],
    totalBalance: 18.25,
    youOwe: false,
    createdAt: '2025-01-01',
  },
  {
    id: '2',
    name: 'Apartment Bills',
    members: [
      { id: '1', name: 'You' },
      { id: '4', name: 'Chris' },
    ],
    totalBalance: -42.5,
    youOwe: true,
    createdAt: '2025-01-08',
  },
];

export const mockExpenses: Expense[] = [
  {
    id: 'expense-1',
    description: 'Dinner at Marina Bay',
    amount: 120.50,
    currency: 'SGD',
    date: '2025-01-03',
    paidBy: '2',
    paidByName: 'Sarah',
    participants: [
      { userId: '1', name: 'You', amount: 40.17, paid: false },
      { userId: '2', name: 'Sarah', amount: 40.16, paid: true },
      { userId: '3', name: 'Mike', amount: 40.17, paid: false },
    ],
    category: 'Food',
    groupId: '1',
  },
  {
    id: 'expense-2',
    description: 'Electricity bill',
    amount: 85,
    currency: 'SGD',
    date: '2025-01-10',
    paidBy: '1',
    paidByName: 'You',
    participants: [
      { userId: '1', name: 'You', amount: 42.5, paid: true },
      { userId: '4', name: 'Chris', amount: 42.5, paid: false },
    ],
    category: 'Utilities',
    groupId: '2',
  },
];

export const mockActivities: Activity[] = [
  {
    id: 'activity-1',
    type: 'expense',
    title: 'Dinner added',
    description: 'Dinner at Marina Bay was split across Weekend Trip.',
    amount: 120.5,
    date: '2025-01-03',
    groupId: '1',
    userId: '2',
  },
  {
    id: 'activity-2',
    type: 'group_created',
    title: 'Group created',
    description: 'Apartment Bills was created for recurring house expenses.',
    date: '2025-01-08',
    groupId: '2',
    userId: '1',
  },
];
