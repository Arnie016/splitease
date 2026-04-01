import { createContext, ReactNode, useContext } from 'react';
import { useExpenses } from '@/hooks/useExpenses';

type ExpensesContextValue = ReturnType<typeof useExpenses>;

const ExpensesContext = createContext<ExpensesContextValue | undefined>(undefined);

export function ExpensesProvider({ children }: { children: ReactNode }) {
  const value = useExpenses();
  return <ExpensesContext.Provider value={value}>{children}</ExpensesContext.Provider>;
}

export function useExpensesContext() {
  const context = useContext(ExpensesContext);

  if (!context) {
    throw new Error('useExpensesContext must be used within an ExpensesProvider.');
  }

  return context;
}
