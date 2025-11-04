import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem("cart");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  const addToCart = (food, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((p) => p._id === food._id);
      if (existing) {
        return prev.map((p) => (p._id === food._id ? { ...p, qty: p.qty + qty } : p));
      }
      return [...prev, { ...food, qty }];
    });
  };

  const updateQty = (foodId, qty) => {
    setItems((prev) => prev.map((p) => (p._id === foodId ? { ...p, qty } : p)));
  };

  const removeFromCart = (foodId) => setItems((prev) => prev.filter((p) => p._id !== foodId));
  const clearCart = () => setItems([]);

  const totalPrice = items.reduce((s, it) => s + it.price * it.qty, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, updateQty, removeFromCart, clearCart, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
