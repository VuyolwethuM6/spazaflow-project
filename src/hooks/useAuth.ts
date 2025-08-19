import { useState, useEffect } from 'react';
import { User } from '../types';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load user from localStorage on app start
    const savedUser = localStorage.getItem('spazaflow_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error loading user from storage:', error);
        localStorage.removeItem('spazaflow_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (phone: string, pin: string): Promise<boolean> => {
    // Demo authentication - in real app, this would be API call
    if (pin === '1234') {
      const newUser: User = {
        id: 'demo-user',
        phone: phone,
        name: "Nomsa's Spaza"
      };
      
      setUser(newUser);
      localStorage.setItem('spazaflow_user', JSON.stringify(newUser));
      return true;
    }
    
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('spazaflow_user');
    // Clear all app data on logout
    localStorage.removeItem('spazaflow_products');
    localStorage.removeItem('spazaflow_transactions');
  };

  return {
    user,
    isLoading,
    login,
    logout
  };
};