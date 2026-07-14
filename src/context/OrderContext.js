import { createContext, useEffect, useState } from "react";

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("orders");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const placeOrder = (order) => {
    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      status: "Pending",
      ...order,
    };

    setOrders([newOrder, ...orders]);
  };

  const hasPurchasedProduct = (productId) => {
    return orders.some((order) =>
      order.items?.some((item) => Number(item.id) === Number(productId))
    );
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        placeOrder,
        hasPurchasedProduct,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};
