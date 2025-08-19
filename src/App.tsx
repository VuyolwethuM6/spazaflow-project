import React, { useState, useEffect } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { ProductsScreen } from './components/ProductsScreen';
import { POSScreen } from './components/POSScreen';
import { AddProductModal } from './components/AddProductModal';
import { QRPaymentScreen } from './components/QRPaymentScreen';
import { SuccessScreen } from './components/SuccessScreen';
import { BottomNavigation } from './components/BottomNavigation';
import { useAuth } from './hooks/useAuth';
import { useProducts } from './hooks/useProducts';
import { useTransactions } from './hooks/useTransactions';
import { useCart } from './hooks/useCart';
import { Product, Transaction, CartItem } from './types';

function App() {
  const [currentScreen, setCurrentScreen] = useState<string>('login');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showQRPayment, setShowQRPayment] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState(0);

  const { user, login, logout } = useAuth();
  const { products, addProduct, editProduct, deleteProduct } = useProducts();
  const { transactions, addTransaction, getTodayTotal } = useTransactions();
  const { cart, addToCart, removeFromCart, clearCart, getCartTotal } = useCart();

  useEffect(() => {
    if (user) {
      setCurrentScreen('dashboard');
    } else {
      setCurrentScreen('login');
    }
  }, [user]);

  const handleShowAddProduct = () => {
    setShowAddProduct(true);
  };

  const handleHideAddProduct = () => {
    setShowAddProduct(false);
  };

  const handleProcessPayment = (method: 'CASH' | 'QR') => {
    const total = getCartTotal();
    if (total === 0) return;

    const transaction: Omit<Transaction, 'id'> = {
      amount: total,
      method: method,
      items: [...cart],
      timestamp: new Date().toISOString()
    };

    addTransaction(transaction);
    setPaymentAmount(total);
    clearCart();

    if (method === 'QR') {
      setShowQRPayment(false);
    }

    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setCurrentScreen('pos');
    }, 3000);
  };

  const handleGenerateQR = () => {
    const total = getCartTotal();
    if (total > 0) {
      setPaymentAmount(total);
      setShowQRPayment(true);
    }
  };

  const handleEditProduct = (product: Product) => {
    const newName = prompt('Product name:', product.name);
    if (newName === null) return;

    const newPrice = prompt('Price (R):', product.price.toString());
    if (newPrice === null) return;

    const price = parseFloat(newPrice);
    if (isNaN(price) || price <= 0) {
      alert('Please enter a valid price');
      return;
    }

    editProduct(product.id, { name: newName.trim(), price });
  };

  const renderScreen = () => {
    if (!user && currentScreen !== 'login') {
      return <LoginScreen onLogin={login} />;
    }

    switch (currentScreen) {
      case 'login':
        return <LoginScreen onLogin={login} />;
      case 'dashboard':
        return (
          <DashboardScreen
            todayTotal={getTodayTotal()}
            transactions={transactions.slice(-10).reverse()}
          />
        );
      case 'products':
        return (
          <ProductsScreen
            products={products}
            onAddProduct={handleShowAddProduct}
            onEditProduct={handleEditProduct}
            onDeleteProduct={deleteProduct}
          />
        );
      case 'pos':
        return (
          <POSScreen
            products={products}
            cart={cart}
            cartTotal={getCartTotal()}
            onAddToCart={addToCart}
            onRemoveFromCart={removeFromCart}
            onClearCart={clearCart}
            onCashPayment={() => handleProcessPayment('CASH')}
            onQRPayment={handleGenerateQR}
          />
        );
      default:
        return <DashboardScreen todayTotal={getTodayTotal()} transactions={[]} />;
    }
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-white">
        <SuccessScreen
          amount={paymentAmount}
          onClose={() => setShowSuccess(false)}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-sm mx-auto bg-white min-h-screen relative shadow-xl">
        {renderScreen()}

        {showAddProduct && (
          <AddProductModal
            onAddProduct={addProduct}
            onClose={handleHideAddProduct}
          />
        )}

        {showQRPayment && (
          <QRPaymentScreen
            amount={paymentAmount}
            onPaymentComplete={() => handleProcessPayment('QR')}
            onClose={() => setShowQRPayment(false)}
          />
        )}

        {user && (
          <BottomNavigation
            currentScreen={currentScreen}
            onScreenChange={setCurrentScreen}
            onLogout={logout}
          />
        )}
      </div>
    </div>
  );
}

export default App;