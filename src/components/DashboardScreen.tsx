import React from 'react';
import { Transaction } from '../types';
import { formatCurrency, formatTime } from '../utils/helpers';

interface DashboardScreenProps {
  todayTotal: number;
  transactions: Transaction[];
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  todayTotal,
  transactions
}) => {
  return (
    <div className="p-6 pb-24 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <div className="text-3xl">📊</div>
      </div>

      {/* Today's Sales Card */}
      <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white p-6 rounded-2xl mb-8 shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <p className="text-emerald-100 font-medium">Today's Sales</p>
          <div className="text-2xl">💰</div>
        </div>
        <p className="text-3xl font-bold">{formatCurrency(todayTotal)}</p>
        <p className="text-emerald-100 text-sm mt-1">
          Keep up the great work!
        </p>
      </div>

      {/* Recent Transactions */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Recent Transactions</h2>
        
        {transactions.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 rounded-2xl">
            <div className="text-6xl mb-4">💳</div>
            <p className="text-slate-600 font-medium">No transactions yet</p>
            <p className="text-slate-500 text-sm mt-1">
              Start selling to see your sales history here
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 border-b border-slate-100 last:border-b-0 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">
                    {transaction.method === 'CASH' ? '💰' : '📱'}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">
                      {formatCurrency(transaction.amount)}
                    </p>
                    <p className="text-sm text-slate-500">
                      {formatTime(transaction.timestamp)}
                    </p>
                  </div>
                </div>
                <div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      transaction.method === 'CASH'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-purple-100 text-purple-700'
                    }`}
                  >
                    {transaction.method}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};