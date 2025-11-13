import React, { createContext, useEffect, useState } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cart_items')) || []; } catch { return []; }
  });

  useEffect(() => { localStorage.setItem('cart_items', JSON.stringify(items)); }, [items]);

  const addItem = (product, qty = 1) => {
    setItems(prev => {
      const pid = product._id || product.product;
      const idx = prev.findIndex(p => p.product === pid);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx].qty = Math.min((copy[idx].qty || 0) + qty, product.quantity || 9999);
        return copy;
      }
      const unitPrice = product.price ?? 0;
      return [...prev, { product: pid, title: product.title, price: unitPrice, qty }];
    });
  };

  const updateQty = (productId, qty) => {
    setItems(prev => prev.map(it => (it.product === productId ? { ...it, qty: Math.max(1, qty) } : it)));
  };

  const removeItem = (productId) => setItems(prev => prev.filter(it => it.product !== productId));
  const clearCart = () => setItems([]);
  const subtotal = items.reduce((s, it) => s + (Number(it.price)||0) * (Number(it.qty)||0), 0);

  return <CartContext.Provider value={{ items, addItem, updateQty, removeItem, clearCart, subtotal }}>{children}</CartContext.Provider>
}
