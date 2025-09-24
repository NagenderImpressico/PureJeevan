'use client';

import React, { ReactNode, useEffect } from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '@/store';
import { useAppDispatch } from '@/store/hooks';
import { loadCartFromStorage } from '@/store/cartSlice';

interface ReduxProviderProps {
  children: ReactNode;
}

// Component to handle initial cart loading from localStorage
const CartInitializer: React.FC<{ children: ReactNode }> = ({ children }) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Load cart from localStorage on client side
    if (typeof window !== 'undefined') {
      const savedCart = localStorage.getItem('persist:root');
      if (savedCart) {
        try {
          const parsed = JSON.parse(savedCart);
          if (parsed.cart) {
            const cartData = JSON.parse(parsed.cart);
            if (cartData.items && Array.isArray(cartData.items)) {
              dispatch(loadCartFromStorage(cartData.items));
            }
          }
        } catch (error) {
          console.error('Error loading cart from localStorage:', error);
        }
      }
    }
  }, [dispatch]);

  return <>{children}</>;
};

export default function ReduxProvider({ children }: ReduxProviderProps) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <CartInitializer>
          {children}
        </CartInitializer>
      </PersistGate>
    </Provider>
  );
}
