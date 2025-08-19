import React from 'react';
import { formatCurrency } from '../utils/helpers';
import { createSimpleQR, generateQRData } from '../utils/qr';

interface QRPaymentScreenProps {
  amount: number;
  onPaymentComplete: () => void;
  onClose: () => void;
}

export const QRPaymentScreen: React.FC<QRPaymentScreenProps> = ({
  amount,
  onPaymentComplete,
  onClose
}) => {
  const qrData = generateQRData(amount, "Nomsa's Spaza");
  const qrCode = createSimpleQR(qrData);

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-slate-200">
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-slate-600 text-2xl"
        >
          ←
        </button>
        <h2 className="text-xl font-bold text-slate-900">Payment QR</h2>
        <div></div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="text-center mb-8">
          <div className="text-4xl font-bold text-emerald-600 mb-2">
            {formatCurrency(amount)}
          </div>
          <p className="text-slate-600">Customer scans to pay</p>
        </div>

        {/* QR Code Display */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200 mb-8">
          <div className="bg-slate-100 p-4 rounded-xl">
            <pre className="text-xs leading-3 font-mono text-slate-800 whitespace-pre">
              {qrCode}
            </pre>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="w-full space-y-3">
          <button
            onClick={onPaymentComplete}
            className="w-full bg-emerald-600 text-white py-4 px-6 rounded-xl font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
          >
            ✅ Simulate Payment Complete
          </button>
          
          <button
            onClick={onClose}
            className="w-full bg-slate-200 text-slate-700 py-3 px-6 rounded-xl font-medium hover:bg-slate-300 transition-colors"
          >
            Cancel
          </button>
        </div>

        <div className="mt-6 text-center text-sm text-slate-500">
          <p>In production, this would show a real QR code</p>
          <p>connected to payment processors like Zapper or SnapScan</p>
        </div>
      </div>
    </div>
  );
};