import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Product, ProductContextType } from '@/types/product';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@Yiponline:products';

const ProductContext = createContext<ProductContextType | undefined>(undefined);

const MAX_PRODUCTS = 5;

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load products from storage on initial render
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
        if (jsonValue !== null) {
          const savedProducts = JSON.parse(jsonValue);
          if (Array.isArray(savedProducts)) {
            setProducts(savedProducts);
          }
        }
      } catch (error) {
        console.error('Failed to load products', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Save products to storage whenever they change
  useEffect(() => {
    const saveProducts = async () => {
      if (!isLoading) {
        try {
          const jsonValue = JSON.stringify(products);
          await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
        } catch (error) {
          console.error('Failed to save products', error);
        }
      }
    };

    saveProducts();
  }, [products, isLoading]);

  const addProduct = useCallback((product: Omit<Product, 'id' | 'timestamp'>) => {
    if (products.length >= MAX_PRODUCTS) {
      Alert.alert(
        'Limit Reached',
        `You can only add up to ${MAX_PRODUCTS} products.`,
        [{ text: 'OK' }]
      );
      return;
    }

    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      timestamp: Date.now(),
    };

    setProducts(prev => [...prev, newProduct]);
  }, [products.length]);

  const removeProduct = useCallback((id: string) => {
    setProducts(prev => prev.filter(product => product.id !== id));
  }, []);

  if (isLoading) {
    return null; 
  }

  return (
    <ProductContext.Provider 
      value={{
        products,
        addProduct,
        removeProduct,
        maxProducts: MAX_PRODUCTS,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = (): ProductContextType => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
