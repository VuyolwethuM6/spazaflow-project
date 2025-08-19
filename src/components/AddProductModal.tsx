import React, { useState, useRef, useEffect } from 'react';
import { useVoiceInput } from '../hooks/useVoiceInput';

interface AddProductModalProps {
  onAddProduct: (product: { name: string; price: number }) => void;
  onClose: () => void;
}

export const AddProductModal: React.FC<AddProductModalProps> = ({
  onAddProduct,
  onClose
}) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');
  const nameInputRef = useRef<HTMLInputElement>(null);
  
  const { isListening, startListening, parseVoiceInput } = useVoiceInput();

  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      setError('Please enter a product name');
      return;
    }

    const priceValue = parseFloat(price);
    if (!price || isNaN(priceValue) || priceValue <= 0) {
      setError('Please enter a valid price');
      return;
    }

    onAddProduct({
      name: name.trim(),
      price: priceValue
    });

    onClose();
  };

  const handleVoiceInput = () => {
    startListening(
      (transcript) => {
        const result = parseVoiceInput(transcript);
        if (result) {
          setName(result.name);
          setPrice(result.price.toFixed(2));
          setError('');
        } else {
          setError(`Couldn't understand "${transcript}". Try saying "Bread, 15 rand"`);
        }
      },
      (error) => {
        setError(error);
      }
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center z-50">
      <div className="bg-white w-full max-w-sm rounded-t-2xl p-6 animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">Add Product</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Product Name
            </label>
            <input
              ref={nameInputRef}
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
              placeholder="e.g. Bread"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Price (R)
            </label>
            <input
              type="number"
              value={price}
              onChange={(e) => {
                setPrice(e.target.value);
                setError('');
              }}
              step="0.01"
              min="0"
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
              placeholder="15.00"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-emerald-600 text-white py-3 px-6 rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
            >
              Add Product
            </button>
            <button
              type="button"
              onClick={handleVoiceInput}
              disabled={isListening}
              className={`w-14 h-14 rounded-xl font-semibold transition-colors flex items-center justify-center ${
                isListening
                  ? 'bg-red-500 text-white animate-pulse'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              🎤
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full bg-slate-200 text-slate-700 py-3 px-6 rounded-xl font-medium hover:bg-slate-300 transition-colors"
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};