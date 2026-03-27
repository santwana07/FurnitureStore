import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], total: '0.00' });
  const [cartCount, setCartCount] = useState(0);
  const { user } = useAuth();

  const fetchCart = async () => {
    if (!user) { setCart({ items: [], total: '0.00' }); setCartCount(0); return; }
    try {
      const res = await axios.get('/api/cart');
      setCart(res.data);
      setCartCount(res.data.items.reduce((sum, i) => sum + i.quantity, 0));
    } catch { }
  };

  useEffect(() => { fetchCart(); }, [user]);

  const addToCart = async (productId, quantity = 1) => {
    await axios.post('/api/cart', { product_id: productId, quantity });
    fetchCart();
  };

  const updateItem = async (itemId, quantity) => {
    await axios.put(`/api/cart/${itemId}`, { quantity });
    fetchCart();
  };

  const removeItem = async (itemId) => {
    await axios.delete(`/api/cart/${itemId}`);
    fetchCart();
  };

  const clearCart = async () => {
    await axios.delete('/api/cart');
    fetchCart();
  };

  return (
    <CartContext.Provider value={{ cart, cartCount, addToCart, updateItem, removeItem, clearCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
