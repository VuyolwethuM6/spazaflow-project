export const generateQRData = (amount: number, merchantName: string): string => {
  const qrData = {
    amount: amount,
    merchant: merchantName,
    transactionId: generateTransactionId(),
    timestamp: new Date().toISOString()
  };
  
  return JSON.stringify(qrData);
};

export const generateTransactionId = (): string => {
  return 'txn_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
};

// Create a simple QR code representation using Unicode box characters
export const createSimpleQR = (data: string): string => {
  // This is a simplified representation - in a real app you'd use a proper QR library
  const size = 21; // Standard QR code minimum size
  const hash = simpleHash(data);
  let qr = '';
  
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      const index = (i * size + j) % hash.length;
      qr += (hash.charCodeAt(index) % 2) ? '██' : '  ';
    }
    qr += '\n';
  }
  
  return qr;
};

const simpleHash = (str: string): string => {
  let hash = 0;
  let result = '';
  
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash + str.charCodeAt(i)) & 0xffffffff;
  }
  
  // Convert hash to a string pattern
  result = Math.abs(hash).toString(16) + str.length.toString(16);
  
  // Pad to ensure consistent length
  while (result.length < 32) {
    result += result;
  }
  
  return result.substring(0, 32);
};