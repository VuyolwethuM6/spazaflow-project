import { useState, useEffect } from 'react';
import { Product } from '../types';
import { generateId } from '../utils/helpers';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('spazaflow_products');
    if (saved) {
      try {
        setProducts(JSON.parse(saved));
      } catch (error) {
        console.error('Error loading products:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('spazaflow_products', JSON.stringify(products));
  }, [products]);

  const addProduct = (productData: { name: string; price: number }) => {
    const newProduct: Product = {
      id: generateId(),
      name: productData.name,
      price: productData.price,
      timestamp: new Date().toISOString()
    };

    setProducts(prev => [...prev, newProduct]);
  };

  const editProduct = (id: string, updates: Partial<Omit<Product, 'id' | 'timestamp'>>) => {
    setProducts(prev => prev.map(product => 
      product.id === id ? { ...product, ...updates } : product
    ));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(product => product.id !== id));
  };

  return {
    products,
    addProduct,
    editProduct,
    deleteProduct
  };
};