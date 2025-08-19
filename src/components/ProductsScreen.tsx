import React from 'react';
import { Product } from '../types';
import { formatCurrency } from '../utils/helpers';
import { VoiceButton } from './VoiceButton';

interface ProductsScreenProps {
  products: Product[];
  onAddProduct: () => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
}

export const ProductsScreen: React.FC<ProductsScreenProps> = ({
  products,
  onAddProduct,
  onEditProduct,
  onDeleteProduct
}) => {
  const handleLongPress = (product: Product) => {
    const action = confirm(`Edit or delete ${product.name}?\n\nOK = Edit, Cancel = Delete`);
    if (action) {
      onEditProduct(product);
    } else {
      const confirmDelete = confirm(`Are you sure you want to delete ${product.name}?`);
      if (confirmDelete) {
        onDeleteProduct(product.id);
      }
    }
  };

  return (
    <div className="p-6 pb-24 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Products</h1>
        <button
          onClick={onAddProduct}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
        >
          + Add
        </button>
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📦</div>
          <p className="text-slate-600 font-medium mb-2">No products yet</p>
          <p className="text-slate-500 text-sm mb-6">
            Add your first product to get started
          </p>
          <button
            onClick={onAddProduct}
            className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
          >
            Add Product
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => onEditProduct(product)}
              onContextMenu={(e) => {
                e.preventDefault();
                handleLongPress(product);
              }}
              className="bg-white border-2 border-slate-200 rounded-2xl p-4 hover:border-emerald-500 hover:shadow-lg transition-all cursor-pointer active:scale-95"
            >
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
          ))}
        </div>
      )}

      <VoiceButton onAddProduct={onAddProduct} />
    </div>
  );
};