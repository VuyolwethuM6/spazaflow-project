import React from 'react';
import { formatCurrency } from '../utils/helpers';

interface SuccessScreenProps {
  amount: number;
  onClose: () => void;
}

export const SuccessScreen: React.FC<SuccessScreenProps> = ({
  amount,
  onClose
}) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="text-8xl mb-6 animate-bounce">✅</div>
      
      <h2 className="text-3xl font-bold text-slate-900 mb-4">
        Payment Successful!
      </h2>
      
      <div className="text-4xl font-bold text-emerald-600 mb-6">
        {formatCurrency(amount)}
      </div>
      
      <p className="text-slate-600 mb-8">
        Transaction completed successfully
      </p>
      
      <button
        onClick={onClose}
        className="bg-emerald-600 text-white py-4 px-8 rounded-xl font-semibold hover:bg-emerald-700 transition-colors text-lg"
      >
        New Sale
      </button>
    </div>
  );
};