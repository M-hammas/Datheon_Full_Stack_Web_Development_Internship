import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import AuthProvider from "./context/AuthContext";

import CartProvider from "./context/CartContext";
import WishlistProvider from "./context/WishlistContext";
import ThemeProvider from "./context/ThemeContext";
import RecentlyViewedProvider from "./context/RecentlyViewedContext";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>

    <ThemeProvider>

      <AuthProvider>

        <RecentlyViewedProvider>

          <WishlistProvider>

            <CartProvider>

              <App />

              <ToastContainer
                position="top-right"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                pauseOnHover
                theme="colored"
              />

            </CartProvider>

          </WishlistProvider>

        </RecentlyViewedProvider>

      </AuthProvider>

    </ThemeProvider>

  </React.StrictMode>
);