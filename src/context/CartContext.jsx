import { createContext, useContext, useState } from "react";

const CartContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  function add(pizza) {
  setCart((prev) => {
    const found = prev.find((item) => item.id === pizza.id);
    if (found) {
      return prev.map((item) =>
        item.id === pizza.id ? { ...item, qty: item.qty + 1 } : item
      );
    }
    return [...prev, { ...pizza, qty: 1 }];
  });
}

  function inc(id) {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  }

  function dec(id) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <CartContext.Provider value={{ cart, add, inc, dec, total }}>
      {children}
    </CartContext.Provider>
  );
}