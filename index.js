import React from "react";

import ReactDOM from "react-dom/client";

import App from "./App";

import CartProvider
from "./components/CartContext";

import WishlistProvider
from "./components/WishlistContext";

import Login from "./components/Login";

const root =
ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(

  <WishlistProvider>

    <CartProvider>

      <App />

    </CartProvider>

  </WishlistProvider>
);