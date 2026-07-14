import { createContext, useEffect, useMemo, useState } from "react";

export const CartContext = createContext({
  cart: [],
  cartCount: 0,
  cartTotal: 0,
  setCart: () => {},
  addToCart: () => {},
  removeFromCart: () => {},
  clearCart: () => {},
});

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + (item.quantity || 1), 0),
    [cart]
  );

  const cartTotal = useMemo(
    () =>
      cart.reduce(
        (total, item) => total + Number(item.price || 0) * (item.quantity || 1),
        0
      ),
    [cart]
  );

  const addToCart = (project, quantity = 1) => {
    const existing = cart.find((item) => item.id === project.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === project.id
            ? { ...item, quantity: (item.quantity || 1) + quantity }
            : item
        )
      );
    } else {
      setCart([...cart, { ...project, quantity }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        cartTotal,
        setCart,
        addToCart,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
