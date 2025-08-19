import { useState, useCallback } from 'react';

export const useVoiceInput = () => {
  const [isListening, setIsListening] = useState(false);

  const startListening = useCallback((onResult: (text: string) => void, onError?: (error: string) => void) => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      onError?.('Speech recognition not supported in this browser');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.lang = 'en-ZA';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
    };

    recognition.onerror = () => {
      setIsListening(false);
      onError?.('Voice recognition error. Please try again.');
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  }, []);

  const parseVoiceInput = (transcript: string): { name: string; price: number } | null => {
    const patterns = [
      /(.+?),?\s+(\d+(?:\.\d{2})?)\s*rand?s?/i,
      /(.+?)\s+r?(\d+(?:\.\d{2})?)/i
    ];

    for (const pattern of patterns) {
      const match = transcript.match(pattern);
      if (match) {
        const name = match[1].trim();
        const price = parseFloat(match[2]);
        
        if (name && !isNaN(price) && price > 0) {
          return { name, price };
        }
      }
    }

    return null;
  };

  return {
    isListening,
    startListening,
    parseVoiceInput
  };
};

// Extend window object for TypeScript
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}