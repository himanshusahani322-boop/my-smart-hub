import { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { getUserStorageKey } from "../utils/storageKey";

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const { currentUser } = useContext(AuthContext);
  const storageKey = getUserStorageKey(currentUser?.uid, "orders");
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    setOrders(saved ? JSON.parse(saved) : []);
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(orders));
  }, [orders, storageKey]);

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
