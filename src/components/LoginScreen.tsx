import React, { useState, useRef, KeyboardEvent } from 'react';
import { validatePhone, validatePIN, formatPhone } from '../utils/helpers';

interface LoginScreenProps {
  onLogin: (phone: string, pin: string) => Promise<boolean>;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [phone, setPhone] = useState('+27 82 123 4567');
  const [pin, setPIN] = useState(['', '', '', '']);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const pinRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null)
  ];

  const handlePINChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    
    const newPIN = [...pin];
    newPIN[index] = value;
    setPIN(newPIN);
    setError('');

    // Move to next input
    if (value && index < 3) {
      pinRefs[index + 1].current?.focus();
    }
  };

  const handlePINKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !pin[index] && index > 0) {
      pinRefs[index - 1].current?.focus();
    }
  };

  const handleLogin = async () => {
    if (!validatePhone(phone)) {
      setError('Please enter a valid phone number');
      return;
    }

    const pinString = pin.join('');
    if (!validatePIN(pinString)) {
      setError('Please enter a 4-digit PIN');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const success = await onLogin(phone, pinString);
      if (!success) {
        setError('Invalid PIN. Demo PIN is 1234');
        // Clear PIN on failed login
        setPIN(['', '', '', '']);
        pinRefs[0].current?.focus();
      }
    } catch (error) {
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhoneChange = (value: string) => {
    setPhone(value);
    setError('');
  };

  return (
    <div className="p-6 min-h-screen flex flex-col">
      {/* Header */}
      <div className="text-center mb-12 mt-8">
        <div className="text-3xl font-bold text-emerald-600 mb-4">
          🛒 SpazaFlow
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Welcome Back</h1>
        <p className="text-slate-600">Enter your phone number and PIN to continue</p>
      </div>

      {/* Form */}
      <div className="flex-1 space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => handlePhoneChange(e.target.value)}
            className="w-full px-4 py-4 border-2 border-slate-200 rounded-xl text-lg focus:border-emerald-500 focus:outline-none transition-colors"
            placeholder="+27 XX XXX XXXX"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Enter PIN
          </label>
          <div className="flex gap-3 justify-center">
            {pin.map((digit, index) => (
              <input
                key={index}
                ref={pinRefs[index]}
                type="password"
                value={digit}
                onChange={(e) => handlePINChange(index, e.target.value)}
                onKeyDown={(e) => handlePINKeyDown(index, e)}
                maxLength={1}
                className="w-14 h-14 text-center text-xl font-bold border-2 border-slate-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
              />
            ))}
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
            {error}
          </div>
        )}

        <button
          onClick={handleLogin}
          disabled={isLoading}
          className="w-full bg-emerald-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Signing In...' : 'Sign In'}
        </button>

        <div className="text-center text-sm text-slate-500 bg-slate-50 p-4 rounded-lg">
          <p><strong>Demo PIN:</strong> 1234</p>
          <p>Use this PIN to access the demo account</p>
        </div>
      </div>
    </div>
  );
};