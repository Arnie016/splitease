export interface GroupMember {
  id: string;
  name: string;
  avatar?: string;
}

export interface ExpenseParticipant {
  userId: string;
  name: string;
  amount: number;
  paid: boolean;
  settled?: boolean;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  currency: string;
  date: string;
  paidBy: string;
  paidByName: string;
  participants: ExpenseParticipant[];
  category?: string;
  groupId?: string;
}

export interface Group {
  id: string;
  name: string;
  members: GroupMember[];
  totalBalance: number;
  youOwe: boolean;
  createdAt: string;
}

export interface Activity {
  id: string;
  type: 'expense' | 'settlement' | 'group_created';
  title: string;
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

export interface BalanceSummary {
  youOwe: number;
  youAreOwed: number;
  totalBalance: number;
}

export interface StoredExpensesState {
  expenses: Expense[];
  groups: Group[];
  activities: Activity[];
}
