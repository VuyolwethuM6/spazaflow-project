export const generateId = (): string => {
  return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
};

export const formatCurrency = (amount: number): string => {
  return `R${amount.toFixed(2)}`;
};

export const formatTime = (timestamp: string): string => {
  const date = new Date(timestamp);
  const today = new Date().toDateString();
  
  if (date.toDateString() === today) {
    return date.toLocaleTimeString('en-ZA', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  } else {
    return date.toLocaleDateString('en-ZA', {
      month: 'short',
      day: 'numeric'
    });
  }
};

export const formatPhone = (phone: string): string => {
  // Simple phone formatting for South African numbers
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('27')) {
    return '+27 ' + cleaned.slice(2, 4) + ' ' + cleaned.slice(4, 7) + ' ' + cleaned.slice(7);
  }
  return phone;
};

export const validatePhone = (phone: string): boolean => {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length >= 10 && cleaned.length <= 13;
};

export const validatePIN = (pin: string): boolean => {
  return /^\d{4}$/.test(pin);
};