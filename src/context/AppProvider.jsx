import { useState, useMemo } from 'react';
import { AppContext } from './useApp';
import { transactions as initialData } from '../data/mockData';

export function AppProvider({ children }) {
  const [theme, setTheme] = useState('dark');
  const [role, setRole] = useState('viewer');
  const [transactions, setTransactions] = useState(initialData);

  const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));
  const toggleRole = () => setRole(r => (r === 'admin' ? 'viewer' : 'admin'));

  const addTransaction = (tx) => {
    setTransactions(prev => [{ ...tx, id: Date.now() }, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const summary = useMemo(() => {
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((s, t) => s + t.amount, 0);
    const totalExpenses = Math.abs(transactions
      .filter(t => t.type === 'expense')
      .reduce((s, t) => s + t.amount, 0));
    const balance = totalIncome - totalExpenses;
    return { totalIncome, totalExpenses, balance };
  }, [transactions]);

  return (
    <AppContext.Provider value={{ theme, toggleTheme, role, toggleRole, transactions, addTransaction, deleteTransaction, summary }}>
      {children}
    </AppContext.Provider>
  );
}