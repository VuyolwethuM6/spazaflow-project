import React from 'react';
import { Product, CartItem } from '../types';
import { formatCurrency } from '../utils/helpers';

interface POSScreenProps {
  products: Product[];
  cart: CartItem[];
  cartTotal: number;
  onAddToCart: (product: Product) => void;
  onRemoveFromCart: (productId: string) => void;
  onClearCart: () => void;
  onCashPayment: () => void;
  onQRPayment: () => void;
}

export const POSScreen: React.FC<POSScreenProps> = ({
  products,
  cart,
  cartTotal,
  onAddToCart,
  onRemoveFromCart,
  onClearCart,
  onCashPayment,
  onQRPayment
}) => {
  const getItemQuantity = (productId: string): number => {
    const item = cart.find(item => item.productId === productId);
    return item ? item.quantity : 0;
  };

  return (
    <div className="p-6 pb-40 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Point of Sale</h1>
        <div className="text-3xl">🛒</div>
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🛒</div>
          <p className="text-slate-600 font-medium mb-2">Add products first</p>
          <p className="text-slate-500 text-sm">
            Go to Products tab to add items for sale
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {products.map((product) => {
            const quantity = getItemQuantity(product.id);
            return (
              <div
                key={product.id}
                onClick={() => onAddToCart(product)}
                className={`relative bg-white border-2 rounded-2xl p-4 transition-all cursor-pointer active:scale-95 ${
                  quantity > 0
                    ? 'border-emerald-500 bg-emerald-50 shadow-lg'
                    : 'border-slate-200 hover:border-emerald-300 hover:shadow-md'
                }`}
              >
                {quantity > 0 && (
                  <div className="absolute -top-2 -right-2 bg-emerald-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                    {quantity}
                  </div>
                )}
                <div className="text-center">
                  <div className="text-3xl mb-2">📦</div>
                  <h3 className="font-semibold text-slate-900 mb-1 text-sm leading-tight">
                    {product.name}
                  </h3>
                  <p className="text-lg font-bold text-emerald-600">
                    {formatCurrency(product.price)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Cart Summary */}
      {cart.length > 0 && (
        <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 w-full max-w-sm px-6">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6">
            <div className="text-center mb-4">
              <p className="text-2xl font-bold text-emerald-600">
                {formatCurrency(cartTotal)}
              </p>
              <p className="text-slate-600 text-sm">
                {cart.reduce((sum, item) => sum + item.quantity, 0)} items in cart
              </p>
            </div>

            <div className="flex gap-3 mb-3">
              <button
                onClick={onCashPayment}
                className="flex-1 bg-amber-500 text-white py-3 px-4 rounded-xl font-semibold hover:bg-amber-600 transition-colors flex items-center justify-center gap-2"
              >
                💰 Cash
              </button>
              <button
                onClick={onQRPayment}
                className="flex-1 bg-purple-500 text-white py-3 px-4 rounded-xl font-semibold hover:bg-purple-600 transition-colors flex items-center justify-center gap-2"
              >
                📱 QR Code
              </button>
            </div>

            <button
              onClick={onClearCart}
              className="w-full bg-slate-200 text-slate-700 py-2 px-4 rounded-lg font-medium hover:bg-slate-300 transition-colors text-sm"
            >
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
};