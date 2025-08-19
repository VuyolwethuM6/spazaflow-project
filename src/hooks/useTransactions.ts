import { useState, useEffect } from 'react';
import { Transaction } from '../types';
import { generateId } from '../utils/helpers';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('spazaflow_transactions');
    if (saved) {
      try {
        setTransactions(JSON.parse(saved));
      } catch (error) {
        console.error('Error loading transactions:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('spazaflow_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transactionData: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transactionData,
      id: generateId()
    };

    setTransactions(prev => [...prev, newTransaction]);
  };

  const getTodayTotal = (): number => {
    const today = new Date().toDateString();
    return transactions
      .filter(t => new Date(t.timestamp).toDateString() === today)
      .reduce((sum, t) => sum + t.amount, 0);
  };

  return {
    transactions,
    addTransaction,
    getTodayTotal
  };
};