export interface User {
  id: string;
  phone: string;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  timestamp: string;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Transaction {
  id: string;
  amount: number;
  method: 'CASH' | 'QR';
  items: CartItem[];
  timestamp: string;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
}

export interface AppState {
  currentScreen: string;
  showAddProduct: boolean;
  showQRPayment: boolean;
  showSuccess: boolean;
}