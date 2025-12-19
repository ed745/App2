
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Transaction, TransactionType, Currency, FinanceState, Settings } from '../types';

interface FinanceContextType extends FinanceState {
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  updateSettings: (s: Partial<Settings>) => void;
  formatCurrency: (amount: number) => string;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('finanza_vuelo_transactions');
    return saved ? JSON.parse(saved) : [];
  });

  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('finanza_vuelo_settings');
    return saved ? JSON.parse(saved) : { currency: Currency.COP, useCommaAsDecimal: false };
  });

  useEffect(() => {
    localStorage.setItem('finanza_vuelo_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('finanza_vuelo_settings', JSON.stringify(settings));
  }, [settings]);

  const addTransaction = useCallback((t: Omit<Transaction, 'id'>) => {
    const newTransaction = { ...t, id: Math.random().toString(36).substr(2, 9) };
    setTransactions(prev => [newTransaction, ...prev]);
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);

  const updateSettings = useCallback((s: Partial<Settings>) => {
    setSettings(prev => ({ ...prev, ...s }));
  }, []);

  const formatCurrency = useCallback((amount: number) => {
    const formatter = new Intl.NumberFormat(settings.currency === Currency.COP ? 'es-CO' : 'en-US', {
      style: 'currency',
      currency: settings.currency,
      minimumFractionDigits: settings.useCommaAsDecimal ? 2 : 0,
    });
    return formatter.format(amount);
  }, [settings]);

  return (
    <FinanceContext.Provider value={{ transactions, settings, addTransaction, deleteTransaction, updateSettings, formatCurrency }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useFinance must be used within FinanceProvider');
  return context;
};
