import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";
import App from "./App";

import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { AddressProvider } from "./context/AddressContext";
import { OrderProvider } from "./context/OrderContext";
import { ReviewProvider } from "./context/ReviewContext";
import { UserProvider } from "./context/UserContext";
import AuthProvider from "./context/AuthContext";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <AuthProvider>
      <UserProvider>
        <WishlistProvider>
          <AddressProvider>
            <OrderProvider>
              <ReviewProvider>
                <CartProvider>
                  <App />
                </CartProvider>
              </ReviewProvider>
            </OrderProvider>
          </AddressProvider>
        </WishlistProvider>
      </UserProvider>
    </AuthProvider>
  </React.StrictMode>
);