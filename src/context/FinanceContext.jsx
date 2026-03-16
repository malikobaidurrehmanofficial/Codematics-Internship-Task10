import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('flow-fund-transactions');
    return saved ? JSON.parse(saved) : [];
  });

  const [budgets, setBudgets] = useState(() => {
    const saved = localStorage.getItem('flow-fund-budgets');
    return saved ? JSON.parse(saved) : {};
  });

  // Undo/Redo history stacks
  const [past, setPast] = useState([]);
  const [future, setFuture] = useState([]);

  useEffect(() => {
    localStorage.setItem('flow-fund-transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('flow-fund-budgets', JSON.stringify(budgets));
  }, [budgets]);

  // Push current state to history before mutating
  const pushHistory = useCallback(() => {
    setPast(prev => [...prev, JSON.parse(JSON.stringify(transactions))]);
    setFuture([]);
  }, [transactions]);

  const addTransaction = (transaction) => {
    pushHistory();
    setTransactions(prev => [{ id: uuidv4(), ...transaction }, ...prev]);
  };

  const editTransaction = (id, updated) => {
    pushHistory();
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updated } : t));
  };

  const deleteTransaction = (id) => {
    pushHistory();
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  // Undo: restore last past state
  const undo = useCallback(() => {
    if (past.length === 0) return;
    const previous = past[past.length - 1];
    setPast(prev => prev.slice(0, -1));
    setFuture(prev => [JSON.parse(JSON.stringify(transactions)), ...prev]);
    setTransactions(previous);
  }, [past, transactions]);

  // Redo: restore first future state
  const redo = useCallback(() => {
    if (future.length === 0) return;
    const next = future[0];
    setFuture(prev => prev.slice(1));
    setPast(prev => [...prev, JSON.parse(JSON.stringify(transactions))]);
    setTransactions(next);
  }, [future, transactions]);

  const canUndo = past.length > 0;
  const canRedo = future.length > 0;

  // Keyboard shortcuts: Ctrl+Z / Ctrl+Y
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault();
        undo();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);

  const updateBudget = (category, amount) => {
    setBudgets(prev => ({ ...prev, [category]: amount }));
  };

  const deleteBudget = (category) => {
    setBudgets(prev => {
      const newBudgets = { ...prev };
      delete newBudgets[category];
      return newBudgets;
    });
  };

  const getDashboardData = () => {
    let totalIncome = 0;
    let totalExpense = 0;
    
    transactions.forEach(t => {
      if (t.type === 'income') totalIncome += Number(t.amount);
      if (t.type === 'expense') totalExpense += Number(t.amount);
    });
    
    const balance = totalIncome - totalExpense;
    
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    let monthlyIncome = 0;
    let monthlyExpense = 0;
    
    transactions.forEach(t => {
      const tDate = new Date(t.date);
      if (tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear) {
        if (t.type === 'income') monthlyIncome += Number(t.amount);
        if (t.type === 'expense') monthlyExpense += Number(t.amount);
      }
    });

    return { 
      totalIncome, 
      totalExpense, 
      balance,
      monthlyIncome,
      monthlyExpense 
    };
  };

  return (
    <FinanceContext.Provider value={{
      transactions, addTransaction, editTransaction, deleteTransaction,
      budgets, updateBudget, deleteBudget, getDashboardData,
      undo, redo, canUndo, canRedo
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);
