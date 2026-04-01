// Mock data for the app

export interface Expense {
  id: string;
  description: string;
  amount: number;
  currency: string;
  date: string;
  paidBy: string;
  participants: { userId: string; amount: number; paid: boolean }[];
  category?: string;
  groupId?: string;
}

export interface Group {
  id: string;
  name: string;
  members: { id: string; name: string; avatar?: string }[];
  totalBalance: number;
  youOwe: boolean;
  createdAt: string;
}

export interface Activity {
  id: string;
  type: 'expense' | 'settlement' | 'group_created';
  description: string;
  amount?: number;
  date: string;
  groupId?: string;
  userId?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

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
    totalBalance: 0,
    youOwe: false,
    createdAt: '2025-01-01',
  },
];

export const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'expense',
    description: 'Dinner at Restaurant',
    amount: 120.50,
    date: '2025-01-03',
    groupId: '1',
  },
];

export const mockExpenses: Expense[] = [];




