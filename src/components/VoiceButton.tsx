import React from 'react';
import { useVoiceInput } from '../hooks/useVoiceInput';

interface VoiceButtonProps {
  onAddProduct: () => void;
}

export const VoiceButton: React.FC<VoiceButtonProps> = ({ onAddProduct }) => {
  const { isListening, startListening, parseVoiceInput } = useVoiceInput();

  const handleVoiceInput = () => {
    startListening(
      (transcript) => {
        const result = parseVoiceInput(transcript);
        if (result) {
          // In a real app, this would automatically add the product
          // For now, we'll just open the add product modal
          onAddProduct();
        } else {
          alert(`Couldn't understand "${transcript}". Try saying "Bread, 15 rand"`);
        }
      },
      (error) => {
        alert(error);
      }
    );
  };

  return (
    <button
      onClick={handleVoiceInput}
      disabled={isListening}
      className={`fixed bottom-32 right-6 w-14 h-14 rounded-full font-semibold transition-all z-10 shadow-lg flex items-center justify-center ${
        isListening
          ? 'bg-red-500 text-white animate-pulse scale-110'
          : 'bg-emerald-600 text-white hover:bg-emerald-700 hover:scale-105'
      }`}
      title="Add product by voice"
    >
      🎤
    </button>
  );
};